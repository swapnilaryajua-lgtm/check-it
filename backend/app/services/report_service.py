"""
PDF Report Generator — produces a detailed deepfake analysis report.

Uses reportlab to create a professional PDF with:
  - Header with "Check It" branding
  - Risk score gauge / summary
  - Confidence interval
  - Mandatory "indicative risk assessment" disclaimer
  - Per-frame breakdown for video
"""

import io
import uuid
import logging
from datetime import datetime

from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY

logger = logging.getLogger(__name__)

# Brand colours from the Stitch design
BRAND_BLUE = colors.HexColor("#1E3A5F")
BRAND_ACCENT = colors.HexColor("#00D9FF")
RISK_HIGH = colors.HexColor("#FF4444")
RISK_MEDIUM = colors.HexColor("#FFB800")
RISK_LOW = colors.HexColor("#00CC66")


def _risk_color(score: float) -> colors.HexColor:
    if score >= 70:
        return RISK_HIGH
    elif score >= 40:
        return RISK_MEDIUM
    return RISK_LOW


def _risk_label(score: float) -> str:
    if score >= 70:
        return "HIGH RISK"
    elif score >= 40:
        return "MODERATE RISK"
    return "LOW RISK"


def generate_report_pdf(
    job_id: str,
    media_type: str,
    original_filename: str,
    risk_score: float,
    confidence_lower: float,
    confidence_upper: float,
    explanation: str,
    frame_scores: list = None,
    created_at: datetime = None,
    completed_at: datetime = None,
) -> bytes:
    """Generate a PDF report and return it as bytes."""

    buffer = io.BytesIO()
    doc = SimpleDocTemplate(
        buffer,
        pagesize=letter,
        topMargin=0.75 * inch,
        bottomMargin=0.75 * inch,
        leftMargin=0.75 * inch,
        rightMargin=0.75 * inch,
    )

    styles = getSampleStyleSheet()

    # Custom styles
    title_style = ParagraphStyle(
        "ReportTitle",
        parent=styles["Title"],
        fontSize=28,
        textColor=BRAND_BLUE,
        spaceAfter=6,
    )
    subtitle_style = ParagraphStyle(
        "ReportSubtitle",
        parent=styles["Normal"],
        fontSize=11,
        textColor=colors.gray,
        spaceAfter=20,
    )
    section_style = ParagraphStyle(
        "SectionHeader",
        parent=styles["Heading2"],
        fontSize=16,
        textColor=BRAND_BLUE,
        spaceBefore=16,
        spaceAfter=8,
    )
    body_style = ParagraphStyle(
        "BodyText",
        parent=styles["Normal"],
        fontSize=10,
        leading=14,
        alignment=TA_JUSTIFY,
    )
    disclaimer_style = ParagraphStyle(
        "Disclaimer",
        parent=styles["Normal"],
        fontSize=8,
        leading=10,
        textColor=colors.gray,
        alignment=TA_JUSTIFY,
        spaceBefore=20,
    )
    risk_style = ParagraphStyle(
        "RiskScore",
        parent=styles["Normal"],
        fontSize=48,
        alignment=TA_CENTER,
        spaceBefore=10,
        spaceAfter=4,
    )
    risk_label_style = ParagraphStyle(
        "RiskLabel",
        parent=styles["Normal"],
        fontSize=14,
        alignment=TA_CENTER,
        spaceAfter=10,
        textColor=colors.gray,
    )

    elements = []

    # === HEADER ===
    elements.append(Paragraph("CHECK IT", title_style))
    elements.append(Paragraph("AI-Generated Media Detection Report", subtitle_style))
    elements.append(
        HRFlowable(
            width="100%", thickness=2, color=BRAND_BLUE,
            spaceAfter=12, spaceBefore=0,
        )
    )

    # === META INFO TABLE ===
    meta_data = [
        ["Report ID:", str(job_id)],
        ["Media Type:", media_type.capitalize()],
        ["Original File:", original_filename],
        ["Submitted:", created_at.strftime("%Y-%m-%d %H:%M UTC") if created_at else "N/A"],
        ["Completed:", completed_at.strftime("%Y-%m-%d %H:%M UTC") if completed_at else "N/A"],
    ]
    meta_table = Table(meta_data, colWidths=[1.8 * inch, 4.5 * inch])
    meta_table.setStyle(TableStyle([
        ("FONTNAME", (0, 0), (0, -1), "Helvetica-Bold"),
        ("FONTSIZE", (0, 0), (-1, -1), 10),
        ("TEXTCOLOR", (0, 0), (0, -1), BRAND_BLUE),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
    ]))
    elements.append(meta_table)
    elements.append(Spacer(1, 16))

    # === RISK SCORE ===
    elements.append(Paragraph("Risk Assessment", section_style))
    color = _risk_color(risk_score)
    label = _risk_label(risk_score)

    elements.append(
        Paragraph(
            f'<font color="{color.hexval()}">{risk_score:.1f}%</font>',
            risk_style,
        )
    )
    elements.append(
        Paragraph(
            f'<font color="{color.hexval()}">{label}</font>',
            risk_label_style,
        )
    )

    # Confidence interval
    ci_text = (
        f"95% Confidence Interval: {confidence_lower:.1f}% – {confidence_upper:.1f}%"
    )
    ci_style = ParagraphStyle(
        "CI", parent=styles["Normal"], fontSize=10,
        alignment=TA_CENTER, textColor=colors.gray,
    )
    elements.append(Paragraph(ci_text, ci_style))
    elements.append(Spacer(1, 12))

    # === ANALYSIS DETAILS ===
    elements.append(Paragraph("Analysis Details", section_style))
    elements.append(Paragraph(explanation, body_style))
    elements.append(Spacer(1, 8))

    # === PER-FRAME TABLE (video only) ===
    if frame_scores and len(frame_scores) > 0:
        elements.append(Paragraph("Per-Frame Breakdown", section_style))
        frame_header = [["Frame", "Timestamp", "Risk Score"]]
        frame_rows = [
            [
                str(f.get("frame_index", "?")),
                f"{f.get('timestamp_sec', 0):.1f}s",
                f"{f.get('risk_score', 0):.1f}%",
            ]
            for f in frame_scores[:30]  # Max 30 in the table
        ]
        frame_table = Table(frame_header + frame_rows, colWidths=[1.5 * inch, 2 * inch, 2 * inch])
        frame_table.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), BRAND_BLUE),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
            ("FONTSIZE", (0, 0), (-1, -1), 9),
            ("ALIGN", (0, 0), (-1, -1), "CENTER"),
            ("GRID", (0, 0), (-1, -1), 0.5, colors.lightgrey),
            ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#F5F5F5")]),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
            ("TOPPADDING", (0, 0), (-1, -1), 4),
        ]))
        elements.append(frame_table)
        elements.append(Spacer(1, 12))

    # === MANDATORY DISCLAIMER ===
    elements.append(
        HRFlowable(width="100%", thickness=1, color=colors.lightgrey, spaceBefore=12)
    )
    disclaimer = (
        "<b>IMPORTANT DISCLAIMER:</b> This report represents an <b>indicative risk assessment</b>, "
        "not proof or verification of authenticity. The confidence interval shown reflects statistical "
        "uncertainty in the model's prediction. Detection accuracy may be lower on heavily compressed "
        "or re-encoded social media content. This analysis uses pretrained third-party checkpoints "
        "(not custom-trained models) and should be interpreted accordingly. No detection method is "
        "100% accurate. This report should not be used as sole evidence in any legal, journalistic, "
        "or regulatory proceeding."
    )
    elements.append(Paragraph(disclaimer, disclaimer_style))

    # === FOOTER ===
    footer = (
        f"Generated by Check It — {datetime.utcnow().strftime('%Y-%m-%d %H:%M UTC')} — "
        "For informational purposes only."
    )
    footer_style = ParagraphStyle(
        "Footer", parent=styles["Normal"], fontSize=7,
        textColor=colors.lightgrey, alignment=TA_CENTER, spaceBefore=16,
    )
    elements.append(Paragraph(footer, footer_style))

    doc.build(elements)
    return buffer.getvalue()
