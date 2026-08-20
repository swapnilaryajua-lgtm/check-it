from typing import Tuple, List, Dict
from app.services.chatbot_safety import check_triggers
from app.services.gemini_client import generate_reply
import logging

logger = logging.getLogger(__name__)

def handle_chat_turn(user_message: str, history: List[Dict[str, str]], detection_context: dict) -> Tuple[str, bool]:
    """
    Orchestrates the chat turn.
    Returns (response_text, escalated_boolean).
    """
    # 1. Check user message for triggers FIRST
    triggered, canned_response = check_triggers(user_message)
    if triggered:
        return canned_response, True

    # 2. Call Gemini
    reply = generate_reply(history, user_message, detection_context)

    # 3. Check Gemini's reply for triggers
    triggered_out, canned_response_out = check_triggers(reply)
    if triggered_out:
        logger.warning("Safety Trigger: Model output caught drifting!")
        return canned_response_out, True

    return reply, False
