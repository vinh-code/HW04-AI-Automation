"""Render the submission's Markdown documents to searchable PDF using Chrome."""
import html
from pathlib import Path
import shutil
import subprocess
import tempfile

import mistune


def render_pdf(source):
    body = mistune.create_markdown(plugins=["table", "strikethrough"])(source.read_text())
    title = html.escape(source.stem)
    base = source.parent.resolve().as_uri() + "/"
    document = f"""<!DOCTYPE html><html lang="vi"><meta charset="utf-8">
    <title>{title}</title><base href="{base}"><style>
    @page {{ size: A4; margin: 16mm 15mm 17mm; }}
    body {{ font: 10.5pt/1.48 "DejaVu Sans", sans-serif; color: #17273c; }}
    h1, h2, h3 {{ line-height: 1.2; break-after: avoid; }}
    h1 {{ font-size: 22pt; }} h2 {{ font-size: 15pt; }} h3 {{ font-size: 11.5pt; }}
    a {{ color: #175486; overflow-wrap: anywhere; }}
    table {{ border-collapse: collapse; width: 100%; font-size: 9pt; }}
    th, td {{ border: 1px solid #cad3df; padding: 5px; text-align: left; }}
    th {{ background: #eef2f8; }}
    tr, img {{ break-inside: avoid; }} img {{ max-width: 98%; max-height: 110mm; }}
    code {{ font: 0.95em "DejaVu Sans Mono", monospace; white-space: nowrap; }}
    pre code {{ white-space: pre-wrap; overflow-wrap: anywhere; }}
    pre {{ white-space: pre-wrap; background: #eef2f8; padding: 9px; }}
    blockquote {{ border-left: 3px solid #567ca9; padding-left: 12px; margin-left: 0; }}
    </style><body>{body}</body></html>"""
    chrome = shutil.which("google-chrome") or shutil.which("chromium")
    if not chrome:
        raise RuntimeError("Install Chrome or Chromium before rendering.")
    with tempfile.TemporaryDirectory() as directory:
        work = Path(directory)
        page = work / "document.html"
        page.write_text(document)
        target = source.with_suffix(".pdf").resolve()
        subprocess.run(
            [chrome, "--headless", "--disable-gpu", "--disable-dev-shm-usage",
             "--allow-file-access-from-files", "--no-pdf-header-footer",
             f"--user-data-dir={work / 'chrome'}", f"--print-to-pdf={target}", page.as_uri()],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE,
        )
        print(target)


if __name__ == "__main__":
    for file in ("REPORT.md", "ai-audit/AI_Audit_Report.md", "ai-audit/AI_Critique.md"):
        render_pdf(Path(file))
