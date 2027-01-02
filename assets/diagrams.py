"""Draws the diagrams of the built site, the deploy runs it after harden.py: python3 assets/diagrams.py site

Chrome opens every page that has one, as wide as a computer and as narrow as a phone, and both drawings go
into the page, so a visitor doesn't load the library for it (1.6 MB). Without Chrome the page stays as it was
and the browser still draws it (docs/javascripts/diagrams.js)."""

import functools
import http.server
import pathlib
import re
import shutil
import subprocess
import sys
import threading

DIAGRAM = re.compile(r'<pre class="diagram">.*?</pre>', re.S)
DRAWING = re.compile(r'<svg[^>]* id="diagram-\d+".*?</svg>', re.S)
POLICY = re.compile(r'<meta http-equiv="Content-Security-Policy"[^>]*>')
# a drawing stands in a shadow root, which Chrome leaves out when it prints the page
# and it never tells what is in view there, so everything is
OPEN = """<script>
Element.prototype.attachShadow = function () { return this; };
window.IntersectionObserver = class {
    constructor(tell) { this.tell = tell; }
    observe(element) { this.tell([{ isIntersecting: true, target: element }]); }
    unobserve() { }
    disconnect() { }
};
</script>"""
# which of the two you see, the same width as in diagrams.js
CHOICE = "<style>.tall { display: none; } @media (max-width: 44.984375em) { .wide { display: none; } .tall { display: block; } }</style>"


class Quiet(http.server.SimpleHTTPRequestHandler):
    """Hands out the built site and says nothing."""

    def log_message(self, *words):
        pass


def draw(chrome, address, width):
    """The drawings on a page, in their order."""
    flags = ["--headless", "--no-sandbox", "--disable-gpu", f"--window-size={width},1000", "--virtual-time-budget=20000"]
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
        address = f"http://127.0.0.1:{server.server_port}/{copy.relative_to(folder).as_posix()}"
        wide, tall = draw(chrome, address, 1200), draw(chrome, address, 600)
        copy.unlink()
        if not len(wide) == len(tall) == len(diagrams):
            print(f"{path}: {len(wide)} and {len(tall)} of {len(diagrams)} diagrams drawn, the browser does it")
            continue
        for diagram, one, other in zip(diagrams, wide, tall):
            drawing = f'{CHOICE}<div class="wide">{one}</div><div class="tall">{other.replace("diagram-", "tall-")}</div>'
            page = page.replace(diagram, f'<div class="diagram"><template shadowrootmode="open">{drawing}</template></div>', 1)
        path.write_text(page, encoding="utf-8")
        print(f"{path}: {len(wide)} drawn")


if __name__ == "__main__":
    main(pathlib.Path(sys.argv[1]))
