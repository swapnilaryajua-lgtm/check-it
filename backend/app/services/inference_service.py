"""
ML Inference Service — Deepfake detection models.

Image: prithivMLmods/Deepfake-Detect-Siglip2  (binary Fake/Real classifier)
Audio: garystafford/wav2vec2-deepfake-voice-detector  (binary bonafide/spoof)
Video: frame-by-frame image analysis at 1 FPS
"""

import io
import os
import uuid
import logging
import tempfile
import numpy as np
from datetime import datetime
from typing import Optional

import torch
from PIL import Image

logger = logging.getLogger(__name__)

# Global model references — loaded once on first use
_image_model = None
_image_processor = None
_audio_model = None
_audio_feature_extractor = None


def _get_device() -> str:
    return "cuda" if torch.cuda.is_available() else "cpu"


def _load_image_model():
    """Lazy-load the Siglip2 deepfake image detector."""
    global _image_model, _image_processor
    if _image_model is not None:
        return _image_model, _image_processor

    from transformers import AutoModelForImageClassification, AutoImageProcessor

    model_name = "prithivMLmods/Deepfake-Detect-Siglip2"
    device = _get_device()
    logger.info("Loading image model '%s' onto %s...", model_name, device)

    _image_processor = AutoImageProcessor.from_pretrained(model_name)
    _image_model = AutoModelForImageClassification.from_pretrained(model_name)
    _image_model.to(device)
    _image_model.eval()

    logger.info("Image model loaded successfully.")
    return _image_model, _image_processor


def _load_audio_model():
    """Lazy-load the Wav2Vec2 deepfake audio detector."""
    global _audio_model, _audio_feature_extractor
    if _audio_model is not None:
        return _audio_model, _audio_feature_extractor

    from transformers import AutoModelForAudioClassification, AutoFeatureExtractor

    model_name = "garystafford/wav2vec2-deepfake-voice-detector"
    device = _get_device()
    logger.info("Loading audio model '%s' onto %s...", model_name, device)

    _audio_feature_extractor = AutoFeatureExtractor.from_pretrained(model_name)
    _audio_model = AutoModelForAudioClassification.from_pretrained(model_name)
    _audio_model.to(device)
    _audio_model.eval()

    logger.info("Audio model loaded successfully.")
    return _audio_model, _audio_feature_extractor


def analyze_image(image_bytes: bytes) -> dict:
    """
    Run deepfake detection on a single image.
    Returns {"risk_score": float, "confidence_lower": float, "confidence_upper": float, "label": str}.
    """
    model, processor = _load_image_model()
    device = _get_device()

    image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    inputs = processor(images=image, return_tensors="pt").to(device)

    with torch.no_grad():
        outputs = model(**inputs)
        logits = outputs.logits
        probs = torch.nn.functional.softmax(logits, dim=-1)[0]

    # Get the label-to-id mapping
    id2label = model.config.id2label
    # Find the "Fake" / "Deepfake" label index
    fake_idx = None
    for idx, label in id2label.items():
        if "fake" in label.lower() or "deepfake" in label.lower():
            fake_idx = int(idx)
            break

    if fake_idx is None:
        # Fallback: assume index 0 is Fake (common convention)
        fake_idx = 0

    fake_prob = probs[fake_idx].item()

    # Confidence interval: simple bootstrap-style approximation
    # For a single-sample prediction we use a Wilson score interval
    n = 1  # single image
    z = 1.96  # 95% CI
    p = fake_prob
    denominator = 1 + z * z / n
    center = (p + z * z / (2 * n)) / denominator
    margin = z * ((p * (1 - p) / n + z * z / (4 * n * n)) ** 0.5) / denominator
    lower = max(0.0, round((center - margin) * 100, 1))
    upper = min(100.0, round((center + margin) * 100, 1))
    risk_score = round(fake_prob * 100, 1)

    predicted_label = id2label[fake_idx] if fake_prob > 0.5 else id2label[1 - fake_idx]

    return {
        "risk_score": risk_score,
        "confidence_lower": lower,
        "confidence_upper": upper,
        "label": predicted_label,
    }


def analyze_audio(audio_bytes: bytes, filename: str = "audio.wav") -> dict:
    """
    Run deepfake detection on an audio file.
    Returns {"risk_score": float, "confidence_lower": float, "confidence_upper": float, "label": str}.
    """
    import librosa

    model, feature_extractor = _load_audio_model()
    device = _get_device()

    # Write to temp file for librosa
    suffix = "." + filename.rsplit(".", 1)[-1] if "." in filename else ".wav"
    with tempfile.NamedTemporaryFile(suffix=suffix, delete=False) as tmp:
        tmp.write(audio_bytes)
        tmp_path = tmp.name

    try:
        # Load audio at 16kHz (what wav2vec2 expects)
        speech, sr = librosa.load(tmp_path, sr=16000)

        # Truncate to 30 seconds max to fit in memory
        max_samples = 30 * 16000
        if len(speech) > max_samples:
            speech = speech[:max_samples]

        inputs = feature_extractor(
            speech,
            sampling_rate=16000,
            return_tensors="pt",
            padding=True,
        ).to(device)

        with torch.no_grad():
            outputs = model(**inputs)
            logits = outputs.logits
            probs = torch.nn.functional.softmax(logits, dim=-1)[0]

        id2label = model.config.id2label

        # Find the "spoof" / "fake" label index
        fake_idx = None
        for idx, label in id2label.items():
            if "spoof" in label.lower() or "fake" in label.lower():
                fake_idx = int(idx)
                break

        if fake_idx is None:
            fake_idx = 0

        fake_prob = probs[fake_idx].item()
        risk_score = round(fake_prob * 100, 1)

        # Wilson score CI
        p = fake_prob
        z = 1.96
        n = 1
        denominator = 1 + z * z / n
        center = (p + z * z / (2 * n)) / denominator
        margin = z * ((p * (1 - p) / n + z * z / (4 * n * n)) ** 0.5) / denominator
        lower = max(0.0, round((center - margin) * 100, 1))
        upper = min(100.0, round((center + margin) * 100, 1))

        predicted_label = id2label[fake_idx] if fake_prob > 0.5 else id2label[1 - fake_idx]

        return {
            "risk_score": risk_score,
            "confidence_lower": lower,
            "confidence_upper": upper,
            "label": predicted_label,
        }
    finally:
        os.unlink(tmp_path)


def analyze_video(video_bytes: bytes, filename: str = "video.mp4") -> dict:
    """
    Run deepfake detection on a video by extracting frames at 1 FPS
    and running the image model on each frame.
    Returns aggregate results with per-frame scores.
    """
    import cv2

    # Write to temp file
    suffix = "." + filename.rsplit(".", 1)[-1] if "." in filename else ".mp4"
    with tempfile.NamedTemporaryFile(suffix=suffix, delete=False) as tmp:
        tmp.write(video_bytes)
        tmp_path = tmp.name

    try:
        cap = cv2.VideoCapture(tmp_path)
        fps = cap.get(cv2.CAP_PROP_FPS) or 30
        total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
        duration = total_frames / fps if fps > 0 else 0

        # Sample at 1 FPS, max 30 frames
        frame_interval = max(1, int(fps))
        max_frames = 30
        frame_scores = []
        frame_idx = 0
        frames_processed = 0

        while cap.isOpened() and frames_processed < max_frames:
            ret, frame = cap.read()
            if not ret:
                break

            if frame_idx % frame_interval == 0:
                # Convert frame to JPEG bytes
                _, buffer = cv2.imencode(".jpg", frame)
                frame_bytes = buffer.tobytes()
                result = analyze_image(frame_bytes)
                frame_scores.append({
                    "frame_index": frame_idx,
                    "timestamp_sec": round(frame_idx / fps, 2),
                    "risk_score": result["risk_score"],
                })
                frames_processed += 1

            frame_idx += 1

        cap.release()

        if not frame_scores:
            return {
                "risk_score": 0.0,
                "confidence_lower": 0.0,
                "confidence_upper": 0.0,
                "label": "Unknown",
                "frame_scores": [],
            }

        # Aggregate: use the mean risk score across frames
        scores = [f["risk_score"] for f in frame_scores]
        mean_score = round(np.mean(scores), 1)
        std_score = np.std(scores) if len(scores) > 1 else 15.0

        lower = max(0.0, round(mean_score - 1.96 * std_score / (len(scores) ** 0.5), 1))
        upper = min(100.0, round(mean_score + 1.96 * std_score / (len(scores) ** 0.5), 1))

        label = "Likely Fake" if mean_score > 50 else "Likely Real"

        return {
            "risk_score": mean_score,
            "confidence_lower": lower,
            "confidence_upper": upper,
            "label": label,
            "frame_scores": frame_scores,
        }
    finally:
        os.unlink(tmp_path)
