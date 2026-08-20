"""
Check It — Evidence Report PDF Generator
"""

import io
from datetime import datetime
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable, KeepTogether
)
from reportlab.lib.enums import TA_CENTER, TA_RIGHT

styles = getSampleStyleSheet()

navy = colors.HexColor("#1a2b4a")
slate = colors.HexColor("#475569")
accent = colors.HexColor("#2563eb")
light_border = colors.HexColor("#cbd5e1")
track_bg = colors.HexColor("#e2e8f0")

RISK_STYLES = {
    "low":    {"fg": colors.HexColor("#15803d"), "bg": colors.HexColor("#f0fdf4"), "border": colors.HexColor("#16a34a"), "label": "LOW RISK"},
    "medium": {"fg": colors.HexColor("#b45309"), "bg": colors.HexColor("#fffbeb"), "border": colors.HexColor("#d97706"), "label": "MEDIUM RISK"},
    "high":   {"fg": colors.HexColor("#b91c1c"), "bg": colors.HexColor("#fef2f2"), "border": colors.HexColor("#dc2626"), "label": "HIGH RISK"},
}

brand_style = ParagraphStyle("Brand", parent=styles["Normal"], fontSize=18, textColor=navy, fontName="Helvetica-Bold")
brand_sub_style = ParagraphStyle("BrandSub", parent=styles["Normal"], fontSize=9.5, textColor=slate)
meta_style = ParagraphStyle("Meta", parent=styles["Normal"], fontSize=8.5, textColor=slate, alignment=TA_RIGHT, leading=12)
h1_style = ParagraphStyle("H1", parent=styles["Heading1"], fontSize=14, textColor=navy, spaceBefore=14, spaceAfter=6)
h2_style = ParagraphStyle("H2", parent=styles["Heading2"], fontSize=11.5, textColor=accent, spaceBefore=10, spaceAfter=4)
body_style = ParagraphStyle("Body", parent=styles["Normal"], fontSize=10, leading=14.5, spaceAfter=6)
small_style = ParagraphStyle("Small", parent=styles["Normal"], fontSize=8.5, textColor=slate, leading=12)
# IMPORTANT: any style with a non-default fontSize must also set `leading` explicitly
score_num_style = ParagraphStyle("ScoreNum", parent=styles["Normal"], fontSize=40, leading=48,
                                  fontName="Helvetica-Bold", alignment=TA_CENTER, spaceAfter=2)
score_label_style = ParagraphStyle("ScoreLabel", parent=styles["Normal"], fontSize=10.5, alignment=TA_CENTER, spaceAfter=2)
ci_style = ParagraphStyle("CI", parent=styles["Normal"], fontSize=9, textColor=slate, alignment=TA_CENTER, spaceBefore=4)


def _badge(text, fg, bg, border):
    p = Paragraph(f'<b><font color="white">{text}</font></b>',
                   ParagraphStyle("BadgeText", fontSize=9.5, alignment=TA_CENTER))
    t = Table([[p]], colWidths=[1.5 * inch])
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), border),
        ("TOPPADDING", (0, 0), (-1, -1), 6),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
        ("ALIGN", (0, 0), (-1, -1), "CENTER"),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
    ]))
    return t


def _gauge(score, risk):
    """Horizontal score gauge built from two colored table cells — no graphics module needed."""
    total_width = 6.2
    filled = max(0.06, total_width * (score / 100.0))
    remaining = total_width - filled
    style = RISK_STYLES[risk]
    t = Table([["", ""]], colWidths=[filled * inch, remaining * inch], rowHeights=[14])
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (0, 0), style["border"]),
        ("BACKGROUND", (1, 0), (1, 0), track_bg),
        ("TOPPADDING", (0, 0), (-1, -1), 0),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("BOX", (0, 0), (-1, -1), 0.5, light_border),
    ]))
    return t


def _callout(label, text, kind="note"):
    palette = {
        "note": ("#eff6ff", "#2563eb"),
        "warn": ("#fef2f2", "#dc2626"),
        "action": ("#f0fdf4", "#16a34a"),
    }[kind]
    bg, border = colors.HexColor(palette[0]), colors.HexColor(palette[1])
    p1 = Paragraph(f'<b><font color="{palette[1]}">{label}</font></b>', body_style)
    p2 = Paragraph(text, body_style)
    t = Table([[p1], [p2]], colWidths=[6.4 * inch])
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), bg),
        ("BOX", (0, 0), (-1, -1), 1, border),
        ("LINEBEFORE", (0, 0), (0, -1), 3, border),
        ("LEFTPADDING", (0, 0), (-1, -1), 10),
        ("RIGHTPADDING", (0, 0), (-1, -1), 10),
        ("TOPPADDING", (0, 0), (-1, -1), 6),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
    ]))
    return t


def _footer(canvas, doc, report_id):
    canvas.saveState()
    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(slate)
    canvas.drawString(0.8 * inch, 0.5 * inch, f"Check It — Report {report_id}")
    canvas.drawRightString(7.7 * inch, 0.5 * inch, f"Page {doc.page}")
    canvas.setStrokeColor(light_border)
    canvas.line(0.8 * inch, 0.68 * inch, 7.7 * inch, 0.68 * inch)
    canvas.restoreState()


def h1(text):
    return Paragraph(text, h1_style)


def h2(text):
    return Paragraph(text, h2_style)


def build_report_pdf(result):
    """
    result keys:
      report_id, generated_at, media_type ("image"|"video"|"audio"), filename,
      score (0-100 float), ci_low, ci_high, risk ("low"|"medium"|"high"),
      explanation (str), model_used (str), frame_summary (str or None),
      limitations (list[str]), report_category (str or None), urgent (bool)
    """
    risk = RISK_STYLES[result["risk"]]

    def footer(canvas, doc):
        _footer(canvas, doc, result["report_id"])

    buffer = io.BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=letter,
                             topMargin=0.7 * inch, bottomMargin=0.85 * inch,
                             leftMargin=0.8 * inch, rightMargin=0.8 * inch)
    story = []

    header = Table([
        [Paragraph("Check It", brand_style), Paragraph(
            f"Report ID: {result['report_id']}<br/>Generated: {result['generated_at']}<br/>"
            f"Media type: {result['media_type'].capitalize()}", meta_style)]
    ], colWidths=[3.5 * inch, 2.9 * inch])
    header.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP")]))
    story.append(header)
    story.append(Paragraph("AI Content Analysis Report", brand_sub_style))
    story.append(Spacer(1, 6))
    story.append(HRFlowable(width="100%", thickness=1, color=navy, spaceAfter=10))

    story.append(_callout(
        "Important: ",
        "This report shows an <b>indicative risk assessment</b>, not proof or verified evidence. "
        "It is provided to support your own report to the relevant authorities — see "
        "\u201cWhat to do next\u201d below.",
        kind="note",
    ))
    story.append(Spacer(1, 10))

    story.append(Paragraph(
        f"<b>File analyzed:</b> {result['filename']} &nbsp;&nbsp; "
        f"<b>Type:</b> {result['media_type'].capitalize()}", body_style
    ))
    story.append(Spacer(1, 6))

    story.append(h1("Detection Result"))
    badge_wrap = Table([[_badge(risk["label"], risk["fg"], risk["bg"], risk["border"])]], colWidths=[6.2 * inch])
    badge_wrap.setStyle(TableStyle([("ALIGN", (0, 0), (-1, -1), "CENTER")]))
    story.append(badge_wrap)
    story.append(Spacer(1, 8))
    story.append(Paragraph(f"<font color='{risk['border']}'>{result['score']:.0f}%</font>", score_num_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph("estimated likelihood the content is AI-generated", score_label_style))
    story.append(Spacer(1, 6))
    story.append(_gauge(result["score"], result["risk"]))
    story.append(Paragraph(f"Confidence interval: {result['ci_low']:.0f}% \u2013 {result['ci_high']:.0f}%", ci_style))
    story.append(Spacer(1, 10))

    story.append(Paragraph(result["explanation"], body_style))
    if result.get("frame_summary"):
        story.append(Paragraph(result["frame_summary"], body_style))

    story.append(h2("How this result was produced"))
    story.append(Paragraph(result["model_used"], body_style))

    story.append(h2("Limitations"))
    for lim in result["limitations"]:
        story.append(Paragraph(f"\u2022 {lim}", small_style))

    story.append(Spacer(1, 10))
    next_section = [h1("What to Do Next")]
    if result.get("urgent"):
        next_section.append(_callout(
            "If you are being threatened or extorted: ",
            "Do not pay or comply. Preserve all messages. Contact the National Cyber Crime "
            "Helpline at <b>1930</b> (toll-free, 24/7) now, in addition to the steps below.",
            kind="warn",
        ))
        next_section.append(Spacer(1, 6))
    next_step_text = (
        f"Based on your result, this likely falls under: <b>{result['report_category']}</b>. "
        if result.get("report_category") else
        "If you believe this content has been or could be used to harm you, consider filing a report."
    )
    next_section.append(_callout(
        "Recommended action: ",
        next_step_text + " You can file a report yourself at "
        "<b>cybercrime.gov.in</b>, using this PDF as supporting material. Check It does not "
        "submit anything on your behalf.",
        kind="action",
    ))
    # Keep this whole block together so it never splits across a page break.
    story.append(KeepTogether(next_section))

    doc.build(story, onFirstPage=footer, onLaterPages=footer)
    
    return buffer.getvalue()
