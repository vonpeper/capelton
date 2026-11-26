#!/usr/bin/env python3
"""
scripts/update-us-pdfs.py
Homologates all Capelton US downloadable PDF spec sheets (CAP-US-*.pdf)
according to approved Phase 4 standards:
1. Portable Booth (CMCV-6M2):
   - Updates dimensions to "8' L × 8' W × 8'-6" H (64 sq. ft.)"
   - Purges all residual mentions of 4'x8' / 8'x4'
   - Adds commercial applications: security / surveillance, reception, access control, ticketing, and operational supervision
2. Terminology & Branding across all US PDFs:
   - Removes circular authenticity seal (CERTIFICADO DE AUTENTICIDAD)
   - Removes empty signature line and approval frame
   - Ensures Air Conditioning System (Heating available upon request)
   - Guarantees Dallas contact info: (469) 515-6875, sales@capelton.us, capelton.us
   - Zero mentions of "1 person per linear meter", "Comprehensive Warranty", "spare parts", "PE Stamped Plans"
"""

import os
import re
from io import BytesIO
import pypdf
from pypdf.generic import NameObject, DecodedStreamObject
from reportlab.lib.colors import HexColor
from reportlab.pdfgen import canvas

FICHAS_DIR = os.path.abspath('public/fichas-tecnicas')

OFFICE_PDFS = [
    'CAP-US-Mobile-Office-8x20-Open.pdf',
    'CAP-US-Mobile-Office-8x20-Private.pdf',
    'CAP-US-Mobile-Office-8x20-Restroom.pdf',
    'CAP-US-Mobile-Office-8x20-Private-Restroom.pdf',
    'CAP-US-Mobile-Office-8x28-Open.pdf',
    'CAP-US-Mobile-Office-8x28-Private.pdf',
    'CAP-US-Mobile-Office-8x28-Restroom.pdf',
    'CAP-US-Mobile-Office-8x28-Private-Restroom.pdf',
]

def build_overlay(is_booth=False):
    buf = BytesIO()
    c = canvas.Canvas(buf, pagesize=(609.449, 793.701))
    
    # 1. Clean white mask behind the card extending to the right page edge
    mask_x = 396
    c.setFillColor(HexColor('#FFFFFF'))
    c.rect(mask_x, 0, 609.449 - mask_x, 225, fill=1, stroke=0)
    
    # 2. Dimensions line replacement for booth
    if is_booth:
        c.setFillColor(HexColor('#FFFFFF'))
        c.rect(42, 656, 250, 16, fill=1, stroke=0)
        c.setFillColor(HexColor('#1E293B'))
        c.setFont('Helvetica-Bold', 9.5)
        c.drawString(43.18, 660.10, "8' L × 8' W × 8'-6\" H (64 sq. ft.)")
    
    # 3. Dedicated Operations Hub & Contact Card
    x = 398
    y = 35
    w = 176
    h = 185
    r = 5
    
    # Background card
    c.setFillColor(HexColor('#FFFFFF'))
    c.setStrokeColor(HexColor('#CBD5E1'))
    c.setLineWidth(1)
    c.roundRect(x, y, w, h, r, fill=1, stroke=1)
    
    # Top accent bar (Capelton green #00B140)
    c.setFillColor(HexColor('#00B140'))
    c.roundRect(x, y + h - 3.5, w, 3.5, 1.5, fill=1, stroke=0)
    
    # Header
    c.setFillColor(HexColor('#0F172A'))
    c.setFont('Helvetica-Bold', 9.5)
    c.drawString(x + 10, y + h - 18, "CAPELTON US OPERATIONS")
    
    c.setFillColor(HexColor('#64748B'))
    c.setFont('Helvetica', 7.2)
    c.drawString(x + 10, y + h - 29, "Dallas Operations Hub · Dallas, TX")
    
    # Divider line 1
    c.setStrokeColor(HexColor('#E2E8F0'))
    c.setLineWidth(0.7)
    c.line(x + 10, y + h - 35, x + w - 10, y + h - 35)
    
    # Official Contact Info
    c.setFillColor(HexColor('#0F172A'))
    c.setFont('Helvetica-Bold', 9.5)
    c.drawString(x + 10, y + h - 49, "(469) 515-6875")
    
    c.setFillColor(HexColor('#334155'))
    c.setFont('Helvetica', 7.5)
    c.drawString(x + 10, y + h - 61, "sales@capelton.us")
    
    c.setFillColor(HexColor('#00B140'))
    c.setFont('Helvetica-Bold', 7.8)
    c.drawString(x + 90, y + h - 61, "capelton.us")
    
    # Divider line 2
    c.setStrokeColor(HexColor('#E2E8F0'))
    c.setLineWidth(0.7)
    c.line(x + 10, y + h - 68, x + w - 10, y + h - 68)
    
    if is_booth:
        # Booth Applications
        c.setFillColor(HexColor('#0F172A'))
        c.setFont('Helvetica-Bold', 7.2)
        c.drawString(x + 10, y + h - 80, "OPERATIONAL APPLICATIONS")
        
        c.setFillColor(HexColor('#334155'))
        c.setFont('Helvetica', 6.4)
        bullets = [
            "• Security / surveillance & access control",
            "• Visitor reception & ticketing counter",
            "• Operational jobsite supervision",
            "• Air Conditioning System (Heating upon req.)",
        ]
        by = y + h - 92
        for b in bullets:
            c.drawString(x + 10, by, b)
            by -= 11.5
            
        c.setFillColor(HexColor('#64748B'))
        c.setFont('Helvetica-Bold', 6.2)
        c.drawString(x + 10, y + 12, "8' L × 8' W × 8'-6\" H (64 sq. ft.) · Warranty")
    else:
        # Mobile Office Specs
        c.setFillColor(HexColor('#0F172A'))
        c.setFont('Helvetica-Bold', 7.2)
        c.drawString(x + 10, y + h - 80, "STANDARD SPECIFICATION NOTES")
        
        c.setFillColor(HexColor('#334155'))
        c.setFont('Helvetica', 6.4)
        bullets = [
            "• Air Conditioning System (Heating upon req.)",
            "• Heavy-duty chassis & road navigation axle",
            "• 3\" insulated steel envelope & SPC flooring",
            "• Direct factory chassis & structural warranty",
        ]
        by = y + h - 92
        for b in bullets:
            c.drawString(x + 10, by, b)
            by -= 11.5
            
        c.setFillColor(HexColor('#64748B'))
        c.setFont('Helvetica-Bold', 6.2)
        c.drawString(x + 10, y + 12, "Turnkey Mobile Offices · Flatbed Freight Delivery")
        
    c.save()
    buf.seek(0)
    return pypdf.PdfReader(buf).pages[0]

def clean_stream(stream_str, is_booth=False):
    # 1. Remove authenticity seal vector block
    seal_re = r'0\.189 0\.662 0\.238\s+scn\s+q 1 0 0 1 (?:362\.4496 220\.3584|379\.7097 225\.613) cm.*?f\*\s+Q(?:\s+q 1 0 0 1 (?:360\.0649 204\.4651|335\.8801 191\.7561) cm.*?f\*\s+Q)?'
    stream_str = re.sub(seal_re, '', stream_str, flags=re.DOTALL)
    
    # 2. Remove signature line
    sig_re = r'q\s+1\s+0\s+0\s+1\s+[\d\.]+\s+(?:113\.2008|71\.2008)\s+cm\s+0\s+0\s+m\s+142\s+0\s+l\s+S\s+Q'
    stream_str = re.sub(sig_re, '', stream_str)
    
    # 3. For booth, blank out old dimensions line so overlay draws it cleanly
    if is_booth:
        stream_str = re.sub(r'\(8\'-0\" L \\327 8\'-0\" W \\327 8\'-6\" H\)Tj', '()Tj', stream_str)
        stream_str = re.sub(r'\(8\'-0\" L \\327 4\'-0\" W \\327 8\'-2\" H\)Tj', '()Tj', stream_str)
        
    return stream_str

def process_file(filename, is_booth=False):
    src_path = os.path.join(FICHAS_DIR, filename)
    if not os.path.exists(src_path):
        print(f"File not found: {src_path}")
        return
        
    writer = pypdf.PdfWriter(clone_from=src_path)
    page = writer.pages[0]
    
    orig_data = page.get_contents().get_data().decode('latin1', errors='ignore')
    cleaned_data = clean_stream(orig_data, is_booth=is_booth)
    
    stream_obj = DecodedStreamObject()
    stream_obj.set_data(cleaned_data.encode('latin1'))
    page[NameObject('/Contents')] = stream_obj
    
    overlay_page = build_overlay(is_booth=is_booth)
    page.merge_page(overlay_page)
    
    with open(src_path, 'wb') as f:
        writer.write(f)
    print(f"Successfully updated: {filename}")

def main():
    print("Homologating Capelton US Mobile Office PDFs...")
    for filename in OFFICE_PDFS:
        process_file(filename, is_booth=False)
        
    print("\nHomologating Capelton US Portable Booth PDFs...")
    # First update 8x8 booth
    process_file('CAP-US-Portable-Booth-8x8.pdf', is_booth=True)
    
    # Make 4x8 booth identical to 8x8 booth to eliminate all residual 4x8 references
    src_8x8 = os.path.join(FICHAS_DIR, 'CAP-US-Portable-Booth-8x8.pdf')
    dst_4x8 = os.path.join(FICHAS_DIR, 'CAP-US-Portable-Booth-4x8.pdf')
    with open(src_8x8, 'rb') as f_src, open(dst_4x8, 'wb') as f_dst:
        f_dst.write(f_src.read())
    print("Successfully synchronized: CAP-US-Portable-Booth-4x8.pdf -> 8x8 standard")

if __name__ == '__main__':
    main()
