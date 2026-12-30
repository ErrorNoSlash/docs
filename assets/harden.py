"""Closes the built site off, run it after every build: python3 assets/harden.py site

Every page gets a policy: only files of this site load, and only the inline scripts that Zensical wrote
itself run (by fingerprint, so an added one doesn't). The library for the diagrams comes from this site
(docs/assets/mermaid.min.js, mermaid 12.4.1 from npm, MIT) instead of the newest one on unpkg.com."""

import base64
import hashlib
import pathlib
import re
import sys

INLINE = re.compile(r"<script(?![^>]*\bsrc=)([^>]*)>(.*?)</script>", re.S)


def policy(page):
    """The policy for one page, with the fingerprints of its own inline scripts."""
    prints = set()
    for attributes, code in INLINE.findall(page):
        if "application/json" not in attributes and code:
            digest = hashlib.sha256(code.encode()).digest()
            prints.add("'sha256-" + base64.b64encode(digest).decode() + "'")
    return (
        f"default-src 'self'; script-src 'self' 'wasm-unsafe-eval' {' '.join(sorted(prints))}; "
        "style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; "
        "worker-src 'self' blob:; object-src 'none'; frame-src 'none'; base-uri 'none'; form-action 'self' mailto:; "
        "upgrade-insecure-requests"
    )


def own_mermaid(folder):
    """Points Zensical's script to the diagram library of this site; it still loads only when it's needed."""
    if not (folder / "assets/mermaid.min.js").is_file():
        sys.exit("assets/mermaid.min.js is missing")
    found = 0
    for path in folder.glob("assets/javascripts/bundle*.js"):
        code = path.read_text(encoding="utf-8")
        code, count = re.subn(r"https://unpkg\.com/mermaid@[^\"]+", "/assets/mermaid.min.js", code)
        found += count
        path.write_text(code, encoding="utf-8")
    if not found:
        sys.exit("Zensical loads its diagram library in another way now: check own_mermaid in assets/harden.py")


def main(folder):
    own_mermaid(pathlib.Path(folder))
    pages = sorted(pathlib.Path(folder).rglob("*.html"))
    if not pages:
        sys.exit(f"no pages in {folder}")
    for path in pages:
        page = path.read_text(encoding="utf-8")
        page = re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]*>', "", page)
        head = re.search(r"<head[^>]*>", page)
        if not head:
            sys.exit(f"no <head> in {path}")
        tag = f'<meta http-equiv="Content-Security-Policy" content="{policy(page)}">'
        path.write_text(page[: head.end()] + tag + page[head.end() :], encoding="utf-8")
    print(f"{len(pages)} pages have a policy")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "site")
