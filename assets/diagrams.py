"""Draws the diagrams of the built site, the deploy runs it after harden.py: python3 assets/diagrams.py site

Chrome opens every page that has one and its finished drawing goes into the page, so a visitor doesn't
load the library for it (1.6 MB). Without Chrome the page stays as it was and the browser still draws it."""

import functools
import http.server
import pathlib
import re
import shutil
import subprocess
import sys
import threading

DIAGRAM = re.compile(r'<pre class="mermaid">.*?</pre>', re.S)
DRAWING = re.compile(r'<svg[^>]* id="__mermaid_\d+".*?</svg>', re.S)
POLICY = re.compile(r'<meta http-equiv="Content-Security-Policy"[^>]*>')
# Zensical hides a drawing in a shadow root, which Chrome leaves out when it prints the page
OPEN = "<script>Element.prototype.attachShadow = function () { return this; };</script>"


class Quiet(http.server.SimpleHTTPRequestHandler):
    """Hands out the built site and says nothing."""

    def log_message(self, *words):
        pass


def draw(chrome, address):
    """The drawings on a page, in their order."""
    flags = ["--headless", "--no-sandbox", "--disable-gpu", "--window-size=1200,1000", "--virtual-time-budget=20000"]
    try:
        printed = subprocess.run([chrome, *flags, "--dump-dom", address], capture_output=True, text=True, timeout=120)
    except subprocess.TimeoutExpired:
        return []
    return DRAWING.findall(printed.stdout)


def main(folder):
    chrome = shutil.which("google-chrome") or shutil.which("chromium")
    if not chrome:
        sys.exit("no Chrome: the browser draws the diagrams")
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=folder))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    for path in sorted(folder.rglob("index.html")):
        page = path.read_text(encoding="utf-8")
        diagrams = DIAGRAM.findall(page)
        if not diagrams:
            continue
        copy = path.with_name("drawing.html")
        copy.write_text(POLICY.sub(OPEN, page), encoding="utf-8")
        drawings = draw(chrome, f"http://127.0.0.1:{server.server_port}/{copy.relative_to(folder).as_posix()}")
        copy.unlink()
        if len(drawings) != len(diagrams):
            print(f"{path}: {len(drawings)} of {len(diagrams)} diagrams drawn, the browser does it")
            continue
        for diagram, drawing in zip(diagrams, drawings):
            page = page.replace(diagram, f'<div class="mermaid"><template shadowrootmode="open">{drawing}</template></div>', 1)
        path.write_text(page, encoding="utf-8")
        print(f"{path}: {len(drawings)} drawn")


if __name__ == "__main__":
    main(pathlib.Path(sys.argv[1]))
