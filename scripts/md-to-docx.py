#!/usr/bin/env python3
"""Convert a letter document (Markdown) into a formatted .docx.

Usage:
    python3 scripts/md-to-docx.py letters/<file>.md letters/<file>.docx

Handles: `#` title, `##` parts (page break before each), `###` subsections,
`---` horizontal rules, `-` bullets, `**bold**` and `*italic*` inline.
"""
import re
import sys

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Pt, RGBColor


def add_runs(paragraph, text):
    for token in re.split(r"(\*\*[^*]+\*\*|\*[^*]+\*)", text):
        if not token:
            continue
        if token.startswith("**") and token.endswith("**"):
            run = paragraph.add_run(token[2:-2])
            run.bold = True
        elif token.startswith("*") and token.endswith("*") and len(token) > 2:
            run = paragraph.add_run(token[1:-1])
            run.italic = True
        else:
            paragraph.add_run(token)


def convert(src_path, out_path):
    source = open(src_path).read()
    doc = Document()

    normal = doc.styles["Normal"]
    normal.font.name = "Georgia"
    normal.font.size = Pt(11)
    normal.paragraph_format.space_after = Pt(8)
    normal.paragraph_format.line_spacing = 1.25

    for name in ("Heading 1", "Heading 2", "Heading 3"):
        style = doc.styles[name]
        style.font.name = "Georgia"
        style.font.color.rgb = RGBColor(0x2B, 0x1F, 0x3A)

    buffer = []

    def flush():
        if not buffer:
            return
        text = " ".join(buffer).strip()
        buffer.clear()
        if not text:
            return
        paragraph = doc.add_paragraph()
        paragraph.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        add_runs(paragraph, text)

    first_part = True
    for raw in source.split("\n"):
        line = raw.rstrip()

        if line.startswith("# "):
            flush()
            heading = doc.add_heading(line[2:].strip(), level=0)
            heading.alignment = WD_ALIGN_PARAGRAPH.CENTER
            continue

        if line.startswith("## "):
            flush()
            if not first_part:
                doc.add_page_break()
            first_part = False
            doc.add_heading(line[3:].strip(), level=1)
            continue

        if line.startswith("### "):
            flush()
            doc.add_heading(line[4:].strip(), level=2)
            continue

        if line.strip() == "---":
            flush()
            continue

        if line.startswith("- "):
            flush()
            paragraph = doc.add_paragraph(style="List Bullet")
            add_runs(paragraph, line[2:].strip())
            continue

        if not line.strip():
            flush()
            continue

        buffer.append(line.strip())

    flush()
    doc.save(out_path)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit("usage: md-to-docx.py <input.md> <output.docx>")
    convert(sys.argv[1], sys.argv[2])
    print("wrote", sys.argv[2])
