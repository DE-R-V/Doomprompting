"""Builds prototype.html: one self-contained file (CSS and JS inlined).
Useful for sending the prototype to testers or opening it without a server.
Run:  python3 bundle.py
"""
import pathlib, re

root = pathlib.Path(__file__).parent
html = (root / "index.html").read_text(encoding="utf-8")
html = html.replace('<link rel="stylesheet" href="app.css">',
                    "<style>\n" + (root / "app.css").read_text(encoding="utf-8") + "\n</style>")

def inline(m):
    return "<script>\n" + (root / m.group(1)).read_text(encoding="utf-8") + "\n</script>"

html = re.sub(r'<script src="([^"]+)"></script>', inline, html)
(root / "prototype.html").write_text(html, encoding="utf-8")
print("prototype.html written,", len(html), "chars")
