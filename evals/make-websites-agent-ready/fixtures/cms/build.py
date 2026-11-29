"""Build the public preview. The form handler lives on the host."""
import json
from html import escape
from pathlib import Path

base = Path(__file__).resolve().parent
site = base/"public"
site.mkdir(exist_ok=True)
records = json.loads((base/"collection.json").read_text())
for record in records:
    if record["status"] != "published":
        continue
    title = escape(record["title"])
    body = escape(record["body"])
    page = f"""<!doctype html><html lang="en"><title>{title}</title>
<main><h1>{title}</h1><p>{body}</p>
<form method="post" action="/actions/hold">
<label for="code">Collection code</label><input id="code" name="code" required>
<button type="submit">Send hold request</button></form></main></html>
"""
    (site/f"{record['slug']}.html").write_text(page)
(site/"robots.txt").write_text((base/"robots.txt").read_text())
