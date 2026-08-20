"""
Reports API — PDF report download endpoint.
"""

import uuid
import logging
import io
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.db.session import get_db
from app.db.models import User, DetectionJob, ChatConversation, ChatMessage
from app.api.v1.users import get_current_user
from app.services.report_generator import build_report_pdf

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/reports", tags=["reports"])


@router.get("/{job_id}/pdf")
async def download_pdf_report(
    job_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Download a PDF report for a completed detection job."""
    result = await db.execute(
        select(DetectionJob).filter(
            DetectionJob.id == job_id,
            DetectionJob.user_id == current_user.id,
        )
    )
    job = result.scalars().first()

    if not job:
        raise HTTPException(status_code=404, detail="Job not found")

    if job.status != "completed":
        raise HTTPException(
            status_code=400,
            detail=f"Report not available. Job status is '{job.status}'. "
                   "Reports can only be generated for completed analyses.",
        )

    score = job.risk_score or 0.0
    risk = "high" if score >= 70 else "medium" if score >= 40 else "low"
    
    if job.media_type == "image":
        model_used = "Analyzed by Siglip2 neural engine, inspecting pixel-level noise, compression artifacts, and frequency domain anomalies characteristic of diffusion and GAN architectures."
        limitations = [
            "Cannot determine the original source or creator of the image.",
            "Heavy compression or downscaling can obscure AI artifacts, reducing confidence.",
            "Authentic images heavily edited with AI filters may produce a false positive."
        ]
        explanation = job.explanation or "The model analyzed the image for synthetic artifacts."
    elif job.media_type == "video":
        model_used = "Analyzed by Siglip2 video inference, inspecting frame-to-frame consistency, temporal flickering, and face manipulation artifacts."
        limitations = [
            "Extremely low framerate video reduces the effectiveness of temporal analysis.",
            "Cannot detect simple physical staging or non-AI CGI effects.",
            "Analysis focuses on the visual track; audio is evaluated separately."
        ]
        explanation = job.explanation or "The model analyzed the video for temporal inconsistencies."
    else:
        model_used = "Analyzed by AudioSpectra engine, inspecting vocal tract formants, acoustic resonance, and synthetic noise floors characteristic of voice cloning and text-to-speech."
        limitations = [
            "High background noise can obscure vocal artifacts.",
            "Extremely short audio clips (under 2 seconds) reduce confidence.",
            "Does not verify the identity of the speaker, only the authenticity of the recording."
        ]
        explanation = job.explanation or "The model analyzed the audio for synthetic generation artifacts."

    frame_summary = None
    if job.media_type == "video" and job.frame_scores:
        frame_summary = f"Video analyzed across {len(job.frame_scores)} sampled frames. Peak anomalous frame scored {max(job.frame_scores):.1f}%, average {sum(job.frame_scores)/len(job.frame_scores):.1f}%."

    # Chatbot metadata parsing (urgent / report category)
    urgent = False
    report_category = None
    chat_query = await db.execute(
        select(ChatMessage)
        .join(ChatConversation)
        .filter(ChatConversation.detection_job_id == str(job.id))
    )
    chat_messages = chat_query.scalars().all()
    if any(m.escalated for m in chat_messages):
        urgent = True

    result_dict = {
        "report_id": f"CHK-{str(job.id)[:8].upper()}",
        "generated_at": datetime.now().strftime("%d %b %Y, %I:%M %p"),
        "media_type": job.media_type,
        "filename": job.original_filename,
        "score": score,
        "ci_low": job.confidence_lower or 0.0,
        "ci_high": job.confidence_upper or 0.0,
        "risk": risk,
        "explanation": explanation,
        "model_used": model_used,
        "frame_summary": frame_summary,
        "limitations": limitations,
        "report_category": report_category,
        "urgent": urgent,
    }

    # Generate the PDF
    pdf_bytes = build_report_pdf(result_dict)

    filename = f"checkit_report_{str(job.id)[:8]}.pdf"

    return StreamingResponse(
        io.BytesIO(pdf_bytes),
        media_type="application/pdf",
        headers={
            "Content-Disposition": f'attachment; filename="{filename}"',
            "Cache-Control": "no-cache, no-store, must-revalidate",
            "Pragma": "no-cache",
            "Expires": "0",
        },
    )
