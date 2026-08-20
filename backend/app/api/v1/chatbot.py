import uuid
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy.orm import selectinload
from typing import List

from app.db.session import get_db
from app.db.models import User, DetectionJob, ChatConversation, ChatMessage
from app.api.v1.users import get_current_user
from app.schemas.chatbot import ChatTurnRequest, ChatTurnResponse
from app.services.contextual_chat import handle_chat_turn

router = APIRouter(prefix="/chatbot", tags=["chatbot"])

@router.post("/message", response_model=ChatTurnResponse)
async def chat_message(
    request: ChatTurnRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Verify detection job
    result = await db.execute(select(DetectionJob).filter(
        DetectionJob.id == request.detection_job_id,
        DetectionJob.user_id == current_user.id
    ))
    job = result.scalars().first()
    if not job:
        raise HTTPException(status_code=404, detail="Detection job not found")

    # Load or create conversation
    history = []
    if request.conversation_id:
        conv_result = await db.execute(
            select(ChatConversation).options(selectinload(ChatConversation.messages))
            .filter(ChatConversation.id == request.conversation_id, ChatConversation.user_id == current_user.id)
        )
        conversation = conv_result.scalars().first()
        if not conversation:
            raise HTTPException(status_code=404, detail="Conversation not found")
        
        if conversation.messages:
            for msg in sorted(conversation.messages, key=lambda x: x.created_at):
                history.append({"role": msg.role, "text": msg.text})
    else:
        conversation = ChatConversation(detection_job_id=job.id, user_id=current_user.id)
        db.add(conversation)
        await db.commit()
        await db.refresh(conversation)

    # Prepare detection context
    context = {
        "media_type": job.media_type,
        "risk_score": job.risk_score
    }

    # Save user message
    user_msg = ChatMessage(
        conversation_id=conversation.id,
        role="user",
        text=request.message,
        escalated=False
    )
    db.add(user_msg)

    # Get reply
    reply_text, escalated = handle_chat_turn(request.message, history, context)

    # Save model message
    model_msg = ChatMessage(
        conversation_id=conversation.id,
        role="model",
        text=reply_text,
        escalated=escalated
    )
    db.add(model_msg)
    await db.commit()

    return ChatTurnResponse(
        conversation_id=conversation.id,
        role="model",
        text=reply_text,
        escalated=escalated
    )

@router.get("/conversations/{job_id}", response_model=List[ChatTurnResponse])
async def get_history(
    job_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Verify detection job
    result = await db.execute(select(DetectionJob).filter(
        DetectionJob.id == job_id,
        DetectionJob.user_id == current_user.id
    ))
    if not result.scalars().first():
        raise HTTPException(status_code=404, detail="Detection job not found")

    conv_result = await db.execute(
        select(ChatConversation).options(selectinload(ChatConversation.messages))
        .filter(ChatConversation.detection_job_id == job_id, ChatConversation.user_id == current_user.id)
        .order_by(ChatConversation.created_at.desc())
    )
    conversation = conv_result.scalars().first()
    
    if not conversation:
        return []
        
    responses = []
    for msg in sorted(conversation.messages, key=lambda x: x.created_at):
        responses.append(ChatTurnResponse(
            conversation_id=conversation.id,
            role=msg.role,
            text=msg.text,
            escalated=msg.escalated
        ))
    return responses
