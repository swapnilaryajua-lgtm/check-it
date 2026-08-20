"""
Detection API — media upload, CSAM gate, and job management.

Flow:
  1. User uploads a file (image, video, or audio).
  2. Determine media_type from the file extension / MIME.
  3. For image/video: run Sightengine CSAM check SYNCHRONOUSLY.
     If flagged → delete bytes from memory, return generic rejection, done.
  4. If safe → store in MinIO, create DetectionJob(status="pending").
  5. Kick off BackgroundTasks for ML inference (Step 3).
"""

import uuid
import logging
from datetime import datetime
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, BackgroundTasks
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.db.session import get_db
from app.db.models import User, DetectionJob
from app.api.v1.users import get_current_user
from app.services.content_safety import check_image_safety
from app.services.storage_service import storage_service
from app.schemas.detection import DetectionResponse, ConfidenceInterval
from app.services.background_worker import run_inference

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/detect", tags=["detect"])

# Allowed extensions by media type
IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".bmp", ".gif"}
VIDEO_EXTENSIONS = {".mp4", ".mov", ".avi", ".mkv", ".webm"}
AUDIO_EXTENSIONS = {".wav", ".mp3", ".flac", ".ogg", ".m4a"}

MAX_FILE_SIZE = 100 * 1024 * 1024  # 100 MB


def _classify_media(filename: str) -> Optional[str]:
    """Return 'image', 'video', or 'audio' based on the file extension."""
    ext = "." + filename.rsplit(".", 1)[-1].lower() if "." in filename else ""
    if ext in IMAGE_EXTENSIONS:
        return "image"
    if ext in VIDEO_EXTENSIONS:
        return "video"
    if ext in AUDIO_EXTENSIONS:
        return "audio"
    return None


@router.post("/upload", response_model=DetectionResponse)
async def upload_media(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    Upload a media file for deepfake detection.
    Images and videos are checked for CSAM FIRST.
    """
    # --- 1. Validate file type ---
    media_type = _classify_media(file.filename or "unknown")
    if media_type is None:
        raise HTTPException(
            status_code=400,
            detail="Unsupported file type. Accepted: images (jpg/png/webp/bmp/gif), "
                   "video (mp4/mov/avi/mkv/webm), audio (wav/mp3/flac/ogg/m4a).",
        )

    # --- 2. Read file bytes and enforce size limit ---
    file_bytes = await file.read()
    if len(file_bytes) > MAX_FILE_SIZE:
        raise HTTPException(status_code=413, detail="File exceeds 100 MB limit.")

    # --- 3. CSAM SAFETY CHECK (images and video only, NOT audio) ---
    csam_checked = False
    csam_flagged = False

    if media_type in ("image", "video"):
        csam_checked = True

        if media_type == "image":
            safety_result = await check_image_safety(file_bytes, file.filename)
        else:
            # For video, extract the very first frame and check it
            first_frame = _extract_first_frame(file_bytes)
            if first_frame is not None:
                safety_result = await check_image_safety(first_frame, file.filename + "_frame0.jpg")
            else:
                # If we can't extract a frame, fail-open but log
                logger.warning("Could not extract first frame from video '%s'", file.filename)
                safety_result = {"safe": True, "reason": None, "raw": {}}

        if not safety_result["safe"]:
            csam_flagged = True
            # HARD RULE: permanently delete file bytes, never store, never preview
            del file_bytes
            logger.critical(
                "Content policy violation — file '%s' from user %s rejected and purged",
                file.filename,
                current_user.id,
            )

            # Create a record for audit purposes only (no file stored)
            job = DetectionJob(
                user_id=current_user.id,
                status="rejected",
                media_type=media_type,
                original_filename="[REDACTED]",
                storage_key="[DELETED]",
                csam_checked=True,
                csam_flagged=True,
            )
            db.add(job)
            await db.commit()

            # Generic rejection — never reveal what was detected
            raise HTTPException(
                status_code=451,
                detail="This file has been rejected. It violates our content policy "
                       "and has been permanently deleted. No further details are available.",
            )

    # --- 4. Store safe file in MinIO ---
    storage_key = f"{current_user.id}/{uuid.uuid4().hex}/{file.filename}"
    content_type = file.content_type or "application/octet-stream"
    storage_service.upload_file(file_bytes, storage_key, content_type)

    # --- 5. Create DetectionJob ---
    job = DetectionJob(
        user_id=current_user.id,
        status="pending",
        media_type=media_type,
        original_filename=file.filename,
        storage_key=storage_key,
        csam_checked=csam_checked,
        csam_flagged=csam_flagged,
    )
    db.add(job)
    await db.commit()
    await db.refresh(job)

    # Kick off ML inference in the background
    background_tasks.add_task(run_inference, str(job.id))

    return DetectionResponse(
        job_id=job.id,
        status=job.status,
        media_type=job.media_type,
        risk_score=None,
        confidence_interval=None,
        explanation="File uploaded successfully. Analysis is queued.",
        created_at=job.created_at,
        completed_at=None,
    )


@router.get("/jobs", response_model=list[DetectionResponse])
async def list_jobs(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """List all detection jobs for the current user."""
    result = await db.execute(
        select(DetectionJob)
        .filter(DetectionJob.user_id == current_user.id)
        .order_by(DetectionJob.created_at.desc())
    )
    jobs = result.scalars().all()
    return [
        DetectionResponse(
            job_id=j.id,
            status=j.status,
            media_type=j.media_type,
            risk_score=j.risk_score,
            confidence_interval=ConfidenceInterval(lower=j.confidence_lower, upper=j.confidence_upper)
            if j.confidence_lower is not None
            else None,
            explanation=j.explanation,
            created_at=j.created_at,
            completed_at=j.completed_at,
        )
        for j in jobs
    ]


@router.get("/jobs/{job_id}", response_model=DetectionResponse)
async def get_job(
    job_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get a single detection job by ID."""
    result = await db.execute(
        select(DetectionJob).filter(
            DetectionJob.id == job_id,
            DetectionJob.user_id == current_user.id,
        )
    )
    job = result.scalars().first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return DetectionResponse(
        job_id=job.id,
        status=job.status,
        media_type=job.media_type,
        risk_score=job.risk_score,
        confidence_interval=ConfidenceInterval(lower=job.confidence_lower, upper=job.confidence_upper)
        if job.confidence_lower is not None
        else None,
        explanation=job.explanation,
        created_at=job.created_at,
        completed_at=job.completed_at,
    )


def _extract_first_frame(video_bytes: bytes) -> Optional[bytes]:
    """Extract the first frame from a video as JPEG bytes using OpenCV."""
    try:
        import cv2
        import numpy as np
        import tempfile
        import os

        # Write to a temp file because cv2.VideoCapture needs a path
        with tempfile.NamedTemporaryFile(suffix=".mp4", delete=False) as tmp:
            tmp.write(video_bytes)
            tmp_path = tmp.name

        try:
            cap = cv2.VideoCapture(tmp_path)
            ret, frame = cap.read()
            cap.release()

            if ret and frame is not None:
                _, buffer = cv2.imencode(".jpg", frame)
                return buffer.tobytes()
            return None
        finally:
            os.unlink(tmp_path)

    except Exception as exc:
        logger.error("Frame extraction failed: %s", exc, exc_info=True)
        return None
