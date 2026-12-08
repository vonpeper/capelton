#!/usr/bin/env python3
"""
scripts/update-us-pdfs.py
Homologates all Capelton US downloadable PDF spec sheets (CAP-US-*.pdf)
using pure pypdf (no external reportlab dependency required):
1. Portable Booth (CAP-US-Portable-Booth-8x8.pdf & legacy 4x8 alias):
   - Homologates dimensions strictly to src/data/us-models.ts:
     "8'-0\" L x 8'-0\" W x 8'-6\" H (64 sq. ft. ext. / 56 sq. ft. usable)"
   - Removes all residual 4x8 / 8x4 or phone mentions
2. All US Spec Sheets:
   - Updates contact card to CAPELTON LLC, Texas Commercial Desk, sales@capelton.us, capelton.us
   - Zero US phone numbers ((469) 515-6875 removed completely)
   - Preserves published warranty wording and Capelton Mexico PDFs untouched
"""

import os
import re
from io import BytesIO
import pypdf
from pypdf.generic import NameObject, DecodedStreamObject

FICHAS_DIR = os.path.abspath("public/fichas-tecnicas")

OFFICE_PDFS = [
    "CAP-US-Mobile-Office-8x20-Open.pdf",
    "CAP-US-Mobile-Office-8x20-Private.pdf",
    "CAP-US-Mobile-Office-8x20-Restroom.pdf",
    "CAP-US-Mobile-Office-8x20-Private-Restroom.pdf",
    "CAP-US-Mobile-Office-8x28-Open.pdf",
    "CAP-US-Mobile-Office-8x28-Private.pdf",
    "CAP-US-Mobile-Office-8x28-Restroom.pdf",
    "CAP-US-Mobile-Office-8x28-Private-Restroom.pdf",
]


def pdf_escape(text: str) -> str:
    return text.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")


def build_pure_pdf_overlay(is_booth: bool = False) -> pypdf.PageObject:
    """Builds a minimal valid single-page PDF 1.4 overlay using standard Helvetica Type1 fonts."""
    W = 609.449
    H = 793.701
    cmds = []

    # 1. Clean white mask over bottom-right contact card area (hides prior overlays cleanly)
    cmds.append("q 1 1 1 rg 394 0 216 230 re f Q")

    # 2. For Portable Booth, mask old dimension callout and draw exact homologated dimensions
    if is_booth:
        cmds.append("q 1 1 1 rg 40 654 275 18 re f Q")
        dim_text = pdf_escape("8'-0\" L x 8'-0\" W x 8'-6\" H (64 sq. ft. ext. / 56 sq. ft. usable)")
        cmds.append(f"BT /F2 8.2 Tf 0.118 0.161 0.231 rg 43.18 660.10 Td ({dim_text}) Tj ET")

    # 3. CAPELTON LLC Contact & Specification Card (zero phone numbers)
    x, y, w, h = 398, 35, 178, 185
    # Card background & border
    cmds.append(f"q 1 1 1 rg 0.796 0.835 0.882 RG 1 w {x} {y} {w} {h} re B Q")
    # Capelton green top bar (#00B140)
    cmds.append(f"q 0 0.694 0.251 rg {x} {y + h - 4} {w} 4 re f Q")

    # Card header
    cmds.append(f"BT /F2 9.5 Tf 0.059 0.090 0.165 rg {x + 10} {y + h - 19} Td (CAPELTON LLC) Tj ET")
    cmds.append(
        f"BT /F1 7.2 Tf 0.392 0.455 0.545 rg {x + 10} {y + h - 30} Td (Texas Commercial Desk - Dallas, TX) Tj ET"
    )
    # Divider 1
    cmds.append(f"q 0.886 0.910 0.941 RG 0.7 w {x + 10} {y + h - 36} m {x + w - 10} {y + h - 36} l S Q")

    # Official Contact (Email + Web + Video Meetings — ZERO phone numbers)
    cmds.append(f"BT /F2 8.8 Tf 0.059 0.090 0.165 rg {x + 10} {y + h - 50} Td (sales@capelton.us) Tj ET")
    cmds.append(f"BT /F2 7.6 Tf 0 0.694 0.251 rg {x + 10} {y + h - 61} Td (https://capelton.us) Tj ET")
    cmds.append(
        f"BT /F1 6.4 Tf 0.392 0.455 0.545 rg {x + 10} {y + h - 71} Td (Email RFQs & Central Time Video Meetings) Tj ET"
    )
    # Divider 2
    cmds.append(f"q 0.886 0.910 0.941 RG 0.7 w {x + 10} {y + h - 77} m {x + w - 10} {y + h - 77} l S Q")

    if is_booth:
        cmds.append(
            f"BT /F2 7.2 Tf 0.059 0.090 0.165 rg {x + 10} {y + h - 89} Td (OPERATIONAL APPLICATIONS) Tj ET"
        )
        bullets = [
            "- Security / surveillance & access control",
            "- Visitor reception & ticketing counter",
            "- Operational jobsite supervision",
            "- A/C System (Heating upon request)",
        ]
        by = y + h - 102
        for b in bullets:
            cmds.append(f"BT /F1 6.4 Tf 0.200 0.255 0.333 rg {x + 10} {by} Td ({pdf_escape(b)}) Tj ET")
            by -= 11.5
        cmds.append(
            f"BT /F2 6.0 Tf 0.392 0.455 0.545 rg {x + 10} {y + 12} Td (8'-0\"x8'-0\"x8'-6\" - 56 sq. ft. usable) Tj ET"
        )
    else:
        cmds.append(
            f"BT /F2 7.2 Tf 0.059 0.090 0.165 rg {x + 10} {y + h - 89} Td (PUBLISHED SPECIFICATION NOTES) Tj ET"
        )
        bullets = [
            "- A/C System (Heating upon request)",
            "- Steel structural framing & single axle",
            "- 3\" pre-painted steel walls & SPC floor",
            "- 3-Yr structural welds / 1-Yr elec. & susp.",
        ]
        by = y + h - 102
        for b in bullets:
            cmds.append(f"BT /F1 6.4 Tf 0.200 0.255 0.333 rg {x + 10} {by} Td ({pdf_escape(b)}) Tj ET")
            by -= 11.5
        cmds.append(
            f"BT /F2 6.0 Tf 0.392 0.455 0.545 rg {x + 10} {y + 12} Td (CAPELTON LLC - Texas Delivery Coordination) Tj ET"
        )

    stream = "\n".join(cmds).encode("latin1")

    # Assemble minimal PDF 1.4 in memory
    objects = []
    objects.append(b"1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n")
    objects.append(b"2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n")
    objects.append(
        f"3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 {W} {H}] "
        f"/Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n".encode("latin1")
    )
    objects.append(b"4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n")
    objects.append(b"5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n")
    objects.append(
        f"6 0 obj\n<< /Length {len(stream)} >>\nstream\n".encode("latin1")
        + stream
        + b"\nendstream\nendobj\n"
    )

    buf = BytesIO()
    buf.write(b"%PDF-1.4\n")
    offsets = [0]
    for obj in objects:
        offsets.append(buf.tell())
        buf.write(obj)
    xref_pos = buf.tell()
    buf.write(f"xref\n0 {len(offsets)}\n".encode("latin1"))
    buf.write(b"0000000000 65535 f \n")
    for off in offsets[1:]:
        buf.write(f"{off:010d} 00000 n \n".encode("latin1"))
    buf.write(
        f"trailer\n<< /Size {len(offsets)} /Root 1 0 R >>\nstartxref\n{xref_pos}\n%%EOF\n".encode("latin1")
    )
    buf.seek(0)
    return pypdf.PdfReader(buf).pages[0]


def clean_stream(stream_str: str, is_booth: bool = False) -> str:
    # Remove any legacy phone strings (escaped or unescaped, with or without space before Tj)
    stream_str = re.sub(r"\([^\)]*515-6875[^\)]*\)\s*Tj", "() Tj", stream_str)
    stream_str = re.sub(r"\(CAPELTON US OPERATIONS\)\s*Tj", "() Tj", stream_str)
    stream_str = re.sub(r"\(Dallas Operations Hub[^\)]*\)\s*Tj", "() Tj", stream_str)
    stream_str = re.sub(r"\(8' L [^\)]*64 sq\. ft\.[^\)]*\)\s*Tj", "() Tj", stream_str)

    if is_booth:
        stream_str = re.sub(r"\(8'-0\" L \\327 8'-0\" W \\327 8'-6\" H\)\s*Tj", "() Tj", stream_str)
        stream_str = re.sub(r"\(8'-0\" L \\327 4'-0\" W \\327 8'-2\" H\)\s*Tj", "() Tj", stream_str)

    return stream_str


def clean_xobjects_recursive(resources, is_booth: bool, visited=None) -> None:
    if visited is None:
        visited = set()
    if not resources or "/XObject" not in resources:
        return
    xobjs = resources["/XObject"].get_object()
    for key in list(xobjs.keys()):
        ref = xobjs[key]
        obj = ref.get_object()
        obj_id = id(obj)
        if obj_id in visited:
            continue
        visited.add(obj_id)
        if obj.get("/Subtype") == "/Form":
            try:
                raw = obj.get_data().decode("latin1", errors="ignore")
                if "515-6875" in raw or "CAPELTON US OPERATIONS" in raw or "64 sq. ft." in raw:
                    cleaned = clean_stream(raw, is_booth=is_booth)
                    obj.set_data(cleaned.encode("latin1"))
            except Exception:
                pass
            if "/Resources" in obj:
                clean_xobjects_recursive(obj["/Resources"].get_object(), is_booth, visited)


def process_file(filename: str, is_booth: bool = False) -> None:
    src_path = os.path.join(FICHAS_DIR, filename)
    if not os.path.exists(src_path):
        print(f"File not found: {src_path}")
        return

    writer = pypdf.PdfWriter(clone_from=src_path)
    page = writer.pages[0]

    # Clean content stream(s) AND any nested merged XObject streams
    contents = page.get_contents()
    if contents is not None:
        orig_data = contents.get_data().decode("latin1", errors="ignore")
        cleaned_data = clean_stream(orig_data, is_booth=is_booth)
        stream_obj = DecodedStreamObject()
        stream_obj.set_data(cleaned_data.encode("latin1"))
        page[NameObject("/Contents")] = stream_obj

    clean_xobjects_recursive(page.get("/Resources"), is_booth=is_booth)

    overlay_page = build_pure_pdf_overlay(is_booth=is_booth)
    page.merge_page(overlay_page)

    with open(src_path, "wb") as f:
        writer.write(f)
    print(f"Successfully updated: {filename}")


def main() -> None:
    print("Homologating Capelton US Mobile Office PDFs (CAPELTON LLC, zero phones)...")
    for filename in OFFICE_PDFS:
        process_file(filename, is_booth=False)

    print("\nHomologating Capelton US Portable Booth PDFs...")
    process_file("CAP-US-Portable-Booth-8x8.pdf", is_booth=True)

    src_8x8 = os.path.join(FICHAS_DIR, "CAP-US-Portable-Booth-8x8.pdf")
    dst_4x8 = os.path.join(FICHAS_DIR, "CAP-US-Portable-Booth-4x8.pdf")
    with open(src_8x8, "rb") as f_src, open(dst_4x8, "wb") as f_dst:
        f_dst.write(f_src.read())
    print("Successfully synchronized: CAP-US-Portable-Booth-4x8.pdf -> 8x8 standard")


if __name__ == "__main__":
    main()
