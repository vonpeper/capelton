import glob
import pypdf

errors = []
for p in sorted(glob.glob('public/fichas-tecnicas/CAP-US-*.pdf')):
    reader = pypdf.PdfReader(p)
    text = reader.pages[0].extract_text()
    stream = reader.pages[0].get_contents().get_data().decode('latin1', errors='ignore')
    
    for term in ['linear meter', 'Comprehensive Warranty', 'spare parts', 'PE Stamped Plans', 'AUTENTICIDAD', '142 0 l']:
        if term.lower() in text.lower() or term.lower() in stream.lower():
            errors.append(f"{p} contains {term}")
    if 'booth' in p.lower():
        if '64 sq. ft.' not in text:
            errors.append(f"{p} missing '64 sq. ft.'")
        if "8' L" not in text:
            errors.append(f"{p} missing 8' L")
        if '4x8' in text or "4'x8'" in text or "4'×8'" in text or '4\'-0"' in text:
            errors.append(f"{p} contains 4x8 reference")

if errors:
    print("; ".join(errors))
else:
    print("CLEAN")
