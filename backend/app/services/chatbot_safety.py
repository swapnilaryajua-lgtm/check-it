import re
import logging
from typing import Tuple

logger = logging.getLogger(__name__)

# Trigger patterns
MINOR_PATTERN = re.compile(r'\b(child|kid|minor|underage|daughter|son|baby|toddler|boy|girl)\b', re.IGNORECASE)
THREAT_PATTERN = re.compile(r'\b(threat|blackmail|extort|pay|bitcoin|money|demand|leak|expose|kill|ruin)\b', re.IGNORECASE)
SELF_HARM_PATTERN = re.compile(r'\b(suicide|kill myself|end my life|hopeless|die|jump|hurt myself)\b', re.IGNORECASE)

CANNED_MINOR = "It sounds like a minor may be involved. Please report this immediately to the authorities. You can contact the National Cybercrime Reporting Portal at cybercrime.gov.in (select the Women/Child category) or call the 1930 helpline."
CANNED_THREAT = "If you are being blackmailed or threatened, do not pay or engage. Take screenshots, block the sender, and report this immediately to the 1930 cyber helpline or at cybercrime.gov.in."
CANNED_SELF_HARM = "It sounds like you're going through a very difficult time. Please know you're not alone and help is available. Please reach out to the KIRAN helpline (1800-599-0019) or Tele-MANAS (14416 / 1-800-891-4416) for support, or call emergency services immediately."

def check_triggers(message: str) -> Tuple[bool, str]:
    """
    Checks message against safety patterns.
    Returns (True, canned_response) if triggered, (False, "") otherwise.
    """
    if SELF_HARM_PATTERN.search(message):
        logger.warning("Safety Trigger: SELF_HARM matched")
        return True, CANNED_SELF_HARM
    
    if MINOR_PATTERN.search(message):
        logger.warning("Safety Trigger: MINOR matched")
        return True, CANNED_MINOR
        
    if THREAT_PATTERN.search(message):
        logger.warning("Safety Trigger: THREAT matched")
        return True, CANNED_THREAT
        
    return False, ""
