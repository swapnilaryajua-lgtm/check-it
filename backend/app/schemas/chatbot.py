from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import datetime

class ChatTurnRequest(BaseModel):
    conversation_id: Optional[UUID] = None
    detection_job_id: UUID
    message: str

class ChatTurnResponse(BaseModel):
    conversation_id: UUID
    role: str
    text: str
    escalated: bool
