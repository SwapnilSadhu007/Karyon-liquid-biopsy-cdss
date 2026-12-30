import os

ROOT = r"C:\Users\USER\liquid-biopsy-mced-cdss"

# 1. Update React App.jsx Header
app_jsx = os.path.join(ROOT, "frontend", "src", "App.jsx")
if os.path.exists(app_jsx):
    with open(app_jsx, "r", encoding="utf-8") as f:
        jsx = f.read()
    jsx = jsx.replace(
        "Oncology Liquid Biopsy Clinical Decision-Support",
        "Karyon — Multi-Cancer Liquid Biopsy Decision-Support"
    )
    with open(app_jsx, "w", encoding="utf-8") as f:
        f.write(jsx)

# 2. Update frontend/index.html Browser Tab Title
index_html = os.path.join(ROOT, "frontend", "index.html")
if os.path.exists(index_html):
    with open(index_html, "r", encoding="utf-8") as f:
        html = f.read()
    html = html.replace(
        "Oncology Liquid Biopsy Decision-Support Dashboard",
        "Karyon | Multi-Cancer Liquid Biopsy CDSS"
    )
    with open(index_html, "w", encoding="utf-8") as f:
        f.write(html)

# 3. Update FastAPI Title in backend/app/main.py
main_py = os.path.join(ROOT, "backend", "app", "main.py")
if os.path.exists(main_py):
    with open(main_py, "r", encoding="utf-8") as f:
        code = f.read()
    code = code.replace(
        "Liquid Biopsy MCED Clinical Decision-Support API",
        "Karyon — Multi-Cancer Liquid Biopsy & Clinical Decision-Support API"
    )
    with open(main_py, "w", encoding="utf-8") as f:
        f.write(code)

# 4. Update README.md Main Heading
readme_md = os.path.join(ROOT, "README.md")
if os.path.exists(readme_md):
    with open(readme_md, "r", encoding="utf-8") as f:
        md = f.read()
    md = md.replace(
        "# Liquid Biopsy Multi-Cancer Early Detection (MCED) & Clinical Decision-Support System",
        "# Karyon — Multi-Cancer Liquid Biopsy & Clinical Decision-Support System"
    )
    with open(readme_md, "w", encoding="utf-8") as f:
        f.write(md)

print("Applied 'Karyon' branding across Frontend, Backend API, and README.md!")
