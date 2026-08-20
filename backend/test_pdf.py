import sys
import os
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), 'backend')))

from app.services.report_generator import build_report_pdf

result_dict = {
    "report_id": "CHK-A1B2C3D4",
    "generated_at": "28 Jun 2026, 6:42 PM IST",
    "media_type": "image",
    "filename": "suspicious_image.jpg",
    "score": 95.0,
    "ci_low": 90.0,
    "ci_high": 99.0,
    "risk": "high",
    "explanation": "The model analyzed the image for synthetic artifacts.",
    "model_used": "Analyzed by Siglip2 neural engine...",
    "frame_summary": None,
    "limitations": [
        "Cannot determine the original source or creator of the image.",
        "Heavy compression or downscaling can obscure AI artifacts, reducing confidence.",
        "Authentic images heavily edited with AI filters may produce a false positive."
    ],
    "report_category": "Financial Fraud",
    "urgent": True,
}

pdf_bytes = build_report_pdf(result_dict)

with open(r"c:\Users\LIGHT\.gemini\antigravity\brain\57f5f271-8c22-41d0-b9db-71895a75fe0c\scratch\test_report.pdf", "wb") as f:
    f.write(pdf_bytes)
    
print("Generated test_report.pdf")
