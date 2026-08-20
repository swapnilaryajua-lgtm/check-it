import logging
from typing import List, Dict
from google import genai
from google.genai import types
from app.core.config import settings
from app.services.chatbot_prompts import SYSTEM_PROMPT

logger = logging.getLogger(__name__)

def generate_reply(history: List[Dict[str, str]], new_message: str, detection_context: dict) -> str:
    """
    Call Gemini API to generate a response.
    history is a list of dicts: {"role": "user"|"model", "text": "..."}
    """
    if not settings.GEMINI_API_KEY:
        logger.error("GEMINI_API_KEY is missing.")
        return "Chat functionality is currently unavailable due to missing configuration."

    try:
        client = genai.Client(api_key=settings.GEMINI_API_KEY)
        
        # Build contents array
        contents = []
        for msg in history:
            role = "user" if msg["role"] == "user" else "model"
            contents.append(types.Content(role=role, parts=[types.Part.from_text(text=msg["text"])]))
            
        # Append context to the new message if this is the start or needed
        context_str = f"[Context: Media Type = {detection_context.get('media_type', 'unknown')}, Risk Score = {detection_context.get('risk_score', 'N/A')}] "
        full_message = context_str + new_message
        
        contents.append(types.Content(role="user", parts=[types.Part.from_text(text=full_message)]))
        
        config = types.GenerateContentConfig(
            system_instruction=SYSTEM_PROMPT,
            temperature=0.3,
        )
        
        response = client.models.generate_content(
            model=settings.GEMINI_MODEL_NAME,
            contents=contents,
            config=config,
        )
        
        return response.text
    except Exception as exc:
        logger.error("Gemini API call failed: %s", exc, exc_info=True)
        return "I'm sorry, I'm having trouble processing that right now. Please try again later."
