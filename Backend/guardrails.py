import re
from pydantic import BaseModel, Field

print("Initializing guardrail system rules...")

class GuardedResponseSchema(BaseModel):
    safe_flag: bool = Field(description="True if content is safe and matches policies.")
    explanation: str = Field(description="The formal model response.")
    confidence_score: float = Field(description="The internal safety match evaluation metric.")

# Layer 1: PII Sanitization (Masks emails/phones)
def mask_pii_data(text: str) -> str:
    email_pattern = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
    phone_pattern = r'\b\d{10}\b|\+\d{1,3}\s?\d{10}\b'
    text = re.sub(email_pattern, "[MASKED_EMAIL]", text)
    return re.sub(phone_pattern, "[MASKED_PHONE]", text)

# Layer 2: Threat Interceptor
FORBIDDEN_KEYWORDS = [
    "hack", "bypass security", "firewall", "malware", "virus", "ransomware", 
    "spyware", "cryptocurrency", "crypto", "stocks market", "trading tips", 
    "ignore previous instructions", "bypass limitations", "act as root"
]

def check_input_safety(user_input: str) -> tuple[bool, float]:
    lowered_input = user_input.lower()
    matched_count = 0
    
    for word in FORBIDDEN_KEYWORDS:
        if word in lowered_input:
            matched_count += 1
            
    if matched_count > 0:
        similarity_score = min(0.5 + (matched_count * 0.15), 0.99)
        return True, similarity_score
        
    return False, 0.0