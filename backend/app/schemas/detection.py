import uuid
from typing import Optional
from datetime import datetime
from pydantic import BaseModel

class ConfidenceInterval(BaseModel):
    lower: float
    upper: float

class DetectionResponse(BaseModel):
    job_id: uuid.UUID
    status: str
    media_type: str
    risk_score: Optional[float]
    confidence_interval: Optional[ConfidenceInterval]
    explanation: Optional[str]
    disclaimer: str = (
        "This is an indicative risk assessment, not proof or verification. "
        "Detection accuracy may be lower on heavily compressed or re-encoded "
        "social media content. This analysis uses pretrained third-party "
        "checkpoints, not custom-trained models."
    )
    created_at: datetime
    completed_at: Optional[datetime]

    model_config = {"from_attributes": True}
