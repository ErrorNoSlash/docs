"""Builds the Dutch pages in nl/ to site/nl, run it after the English build: python3 assets/dutch.py

Zensical makes one language at a time, so the Dutch site is a second build with the same settings (zensical.toml),
the same scripts and styles (docs/) and the texts below in Dutch. Both builds are written to site/."""

import pathlib
import re
import shutil
import subprocess
import sys

SITE = "https://docs.errornoslash.be/"
CHANGES = (
    ('site_name = "Documentation"', 'site_name = "Documentatie"\ndocs_dir = "build-nl"\nsite_dir = "site/nl"'),
    (
        "How my projects work: websites, my NixOS setup, homelab and Minecraft servers.",
        "Hoe mijn projecten werken: websites, mijn NixOS-setup, homelab en Minecraft-servers.",
    ),
    ('site_url = "https://docs.errornoslash.be/"', 'site_url = "https://docs.errornoslash.be/nl/"'),
    ('language = "en"', 'language = "nl"'),
    ('name = "Nederlands"\nlink = "/nl/"\nlang = "nl"', 'name = "English"\nlink = "/"\nlang = "en"'),
    ("Switch to light mode", "Naar de lichte modus"),
    ("Switch to dark mode", "Naar de donkere modus"),
)

# the search panel has no translations of its own; a text that changed stays English
SEARCH = (
    ('"Loading search\\u2026"', '"Zoeken laden\\u2026"'),
    ('"Search is unavailable. Reload the page to try again."', '"Zoeken werkt nu niet. Laad de pagina opnieuw."'),
    ('"No results"', '"Geen resultaten"'),
    ('"Search results"', '"Zoekresultaten"'),
    ('"Close search"', '"Zoeken sluiten"'),
    ('"Search"', '"Zoeken"'),
    ('Intl.NumberFormat("en-US")', 'Intl.NumberFormat("nl-BE")'),
    ('"result":"results"', '"resultaat":"resultaten"'),
)


def one_sitemap(folder):
    """Tells search engines which two pages belong together, in one sitemap for both languages."""
    dutch = folder / "nl/sitemap.xml"
    places = re.findall(r"<loc>https://[^/]+/nl/([^<]*)</loc>", dutch.read_text(encoding="utf-8"))
    pages = "".join(
        f'<url><loc>{SITE}{start}{place}</loc><xhtml:link rel="alternate" hreflang="en" href="{SITE}{place}"/>'
        f'<xhtml:link rel="alternate" hreflang="nl" href="{SITE}nl/{place}"/></url>\n'
        for place in places
        for start in ("", "nl/")
    )
    (folder / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
        f'xmlns:xhtml="http://www.w3.org/1999/xhtml">\n{pages}</urlset>\n',
        encoding="utf-8",
    )
    # zensical names only the two home pages, on every page
    for path in folder.rglob("*.html"):
        page = path.read_text(encoding="utf-8")
        path.write_text(re.sub(r'<link rel="alternate"[^>]*hreflang=[^>]*>', "", page), encoding="utf-8")


def main():
    settings = pathlib.Path("zensical.toml").read_text(encoding="utf-8")
    for old, new in CHANGES:
        if settings.count(old) != 1:
            sys.exit(f"zensical.toml changed, check CHANGES in assets/dutch.py: {old}")
        settings = settings.replace(old, new)
    pages, config = pathlib.Path("build-nl"), pathlib.Path("zensical.nl.toml")
    shutil.rmtree(pages, ignore_errors=True)
    shutil.copytree("docs", pages, ignore=shutil.ignore_patterns("social-card.png", "mermaid*"))
    # a page without a translation stays English
    shutil.copytree("nl", pages, dirs_exist_ok=True)
    for path in sorted(pathlib.Path("docs").glob("*.md")):
        if not pathlib.Path("nl", path.name).is_file():
            print(f"::warning::no Dutch page, it stays English: {path.name}")
    config.write_text(settings, encoding="utf-8")
    try:
        subprocess.run(["zensical", "build", "--clean", "--config-file", str(config)], check=True)
    finally:
        shutil.rmtree(pages)
        config.unlink()
    for path in pathlib.Path("site/nl").glob("assets/javascripts/bundle*.js"):
        code = path.read_text(encoding="utf-8")
        for old, new in SEARCH:
            if old not in code:
                print(f"::warning::the Dutch search still says {old}")
            code = code.replace(old, new)
        path.write_text(code, encoding="utf-8")
    # the theme names the link behind every heading itself
    for path in pathlib.Path("site/nl").rglob("*.html"):
        page = path.read_text(encoding="utf-8")
        path.write_text(page.replace('title="Permanent link"', 'title="Link naar dit stuk"'), encoding="utf-8")
    one_sitemap(pathlib.Path("site"))


if __name__ == "__main__":
    main()
