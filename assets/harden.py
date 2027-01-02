"""Closes the built site off, run it after every build: python3 assets/harden.py site

Every page gets a policy: only files of this site load, and only the inline scripts that Zensical wrote
itself run (by fingerprint, so an added one doesn't).
It also marks the tables and the notes in code, so extra.css can put them under each other on phones,
and helps people who use the keyboard or a screen reader past what the theme leaves empty."""

import base64
import hashlib
import pathlib
import re
import sys

INLINE = re.compile(r"<script(?![^>]*\bsrc=)([^>]*)>(.*?)</script>", re.S)
TABLE = re.compile(r"<table>.*?</table>", re.S)
# a line of code with a note behind it: the code, the room between them, the note
NOTE = re.compile(r'(</a>.*\S)(<span class="w"> +</span>| {2,})(<span class="c1?">.*</span>|#.*)$', re.M)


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


def label_cells(table):
    """Gives every cell the name of its column, in a table with more than two of them."""
    names = [re.sub(r"<[^>]+>", "", name).strip() for name in re.findall(r"<th[^>]*>(.*?)</th>", table.group(), re.S)]
    if len(names) < 3:
        return table.group()

    def label_row(row):
        labels = iter([""] + [f' data-label="{name.replace(chr(34), "&quot;")}"' for name in names[1:]])
        return re.sub(r"<td(?=[ >])", lambda cell: cell.group() + next(labels, ""), row.group())

    return re.sub(r"<tr>.*?</tr>", label_row, table.group(), flags=re.S)


def for_phones(page):
    page = TABLE.sub(label_cells, page)
    return NOTE.sub(r'\1<span class="note-room">\2</span><span class="note">\3</span>', page)


def for_readers(page):
    """The tab key skips the empty links on lines of code, and a box in a list says what it means."""
    words = ("te doen", "klaar") if '<html lang="nl"' in page else ("to do", "done")
    page = page.replace('<a id="__codelineno', '<a tabindex="-1" aria-hidden="true" id="__codelineno')
    return re.sub(
        r'<input type="checkbox"(?= disabled)([^>]*)>',
        lambda box: f'<input type="checkbox" aria-label="{words["checked" in box[1]]}"{box[1]}>',
        page,
    )


def main(folder):
    pages = sorted(pathlib.Path(folder).rglob("*.html"))
    if not pages:
        sys.exit(f"no pages in {folder}")
    for path in pages:
        page = path.read_text(encoding="utf-8")
        page = for_readers(for_phones(re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]*>', "", page)))
        head = re.search(r"<head[^>]*>", page)
        if not head:
            sys.exit(f"no <head> in {path}")
        tag = f'<meta http-equiv="Content-Security-Policy" content="{policy(page)}">'
        path.write_text(page[: head.end()] + tag + page[head.end() :], encoding="utf-8")
    print(f"{len(pages)} pages have a policy")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "site")
