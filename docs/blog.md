---
share: Blog
description: "How my blog is built with Zola and the Terminus theme."
---

# Blog

My blog at **[blog.errornoslash.be](https://blog.errornoslash.be)**, where I write about the projects I make. It's built with **[Zola](https://www.getzola.org)**, a static site generator that is one binary with no runtime, on top of the **[Terminus](https://github.com/ebkalderon/terminus)** theme with my own colours and fonts layered over it. Posts are **Markdown**, written in my editor or in **Pages CMS**, and every push to `main` goes live through **GitHub Actions**.

!!! info "Repository"
    [github.com/ErrorNoSlash/blog](https://github.com/ErrorNoSlash/blog) · Zola 0.22 · Terminus theme · GitHub Pages

## Posts so far

| Post | About |
| ---- | ----- |
| [How I built this blog](https://blog.errornoslash.be/blog/how-i-built-this-blog/) | Zola, the theme and the deploy |
| [How I redesigned my contact site](https://blog.errornoslash.be/blog/redesign-contact/) | the contact site's redesign |
| [Inside my redesigned homelab](https://blog.errornoslash.be/blog/redesign-homelab-v1/) | the [homelab](homelab.md) |

## Structure

```
blog/
├── zola.toml           # site config: taxonomies, feeds, search, menu, socials
├── content/
│   ├── blog/           # the posts, a Markdown file for each language
│   ├── archive/        # every post by year
│   └── projects/       # the projects page
├── templates/          # my copies of a few theme templates (Zola uses them instead)
├── static/
│   ├── css/            # custom-palette.css (colours) and errornoslash.css (everything else)
│   ├── fonts/          # Archivo and Sometype Mono
│   └── js/             # the theme picker, the preloader, the cursor and the hovers
├── syntaxes/           # the monokai-classic code highlighting theme
├── themes/terminus/    # the theme, as a git submodule: never edited in place
├── .pages.yml          # Pages CMS: which fields a post has
└── .github/workflows/  # build and deploy
```

## The theme, without touching the theme

Terminus is a **git submodule** and stays untouched. Everything that's mine sits next to it, and **Zola prefers a file in the site over the theme's file at the same path**, so a copy in `templates/` or `static/` quietly replaces the theme's.

| File | Does |
| ---- | ---- |
| `static/css/custom-palette.css` | the colours of the two schemes |
| `static/css/errornoslash.css` | fonts, header, boxes, posts, code, footer, preloader and cursor |
| `static/js/theme-switcher.js` | the theme picker, with just my two schemes and an icon that turns from a sun into a moon |
| `static/js/helpers.js`, `cursor.js`, `themeReveal.js`, `copy.js` | the same files as on my [other sites](personal-website.md#shared-with-the-other-sites) |
| `static/images/blog-cover.png` | the share image |
| `templates/base.html` | the theme's base, plus the fonts, the preloader and the cursor |
| `templates/partials/menu.html` | the menu, plus the button to the other language |
| `templates/partials/footer.html` | the socials as square cells and the copyright bar |
| `templates/page.html` | a cleaner "more posts": one card for the newer post, one for the older |

!!! warning "Updating the theme"
    After `git submodule update --remote themes/terminus`, compare the shadowed files (`static/js/theme-switcher.js` and everything in `templates/`) with the theme's new copies, in case they changed.

### Colours

| Scheme | Background | Text |
| ------ | ---------- | ---- |
| `errorno-dark` (default) | `#040507` | `#ececec` |
| `errorno-light` | `#e4e4e4` | `#1a1a1a` |

The look matches the [personal website](personal-website.md) and the [contact page](contact.md): Sometype Mono for text and code, Archivo for titles, square boxes with few lines, only a few round things (the theme button, *read more* and the footer bar), the same preloader on a first visit, the same squares between pages and the same round cursor on desktop.

## Features

- :lucide-languages: **English and Dutch**: English is the default, the same page in Dutch is under `/nl/`.
- :lucide-search: **Search** over every post, from an index Zola builds.
- :lucide-tag: **Tags and categories**, each with its own page and its own feed.
- :lucide-rss: **RSS/Atom feeds** for the whole blog.
- :lucide-info: **GitHub-style alerts** in posts (`> [!NOTE]`, `> [!WARNING]`, …), emoji, footnotes at the bottom.
- :lucide-image: **Responsive images** in five widths, loaded lazily.
- :lucide-sun-moon: **A theme picker** in the nav, remembered per browser.

## Writing a post

Either drop a Markdown file in `content/blog/`, or open the repo in **[Pages CMS](https://pagescms.org)**, which reads `.pages.yml` and gives each post a form: title, slug (the filename and the address), date and tags, with images uploaded to `static/images`.

```toml
+++
title = "post title"
date = 2026-07-21
[taxonomies]
tags = ["nix", "zola"]
+++

Post body here.
```

The Dutch version is the same file with `.nl.md` at the end and the same slug: `my-post.md` and `my-post.nl.md`. A post without one is only in the English list. The words around the posts (*read more*, *older posts*) are in `zola.toml`, under `[translations]` and `[languages.nl.translations]`.

## Running it

Clone **with the theme**, or Zola refuses to build:

```fish
git clone --recurse-submodules https://github.com/ErrorNoSlash/blog
cd blog
nix develop <flake>#zola    # a shell with zola in it
zola serve                  # live reload at http://127.0.0.1:1111
```

## Deploy

Every push to `main` runs the **Blog** workflow: check out the repo with its submodule, install the pinned Zola release, `zola build`, turn the scripts and styles of every page into one small file each (`assets/pack.py`), and publish `public/` to GitHub Pages.
