---
share: Contact
description: "How my link page is built in plain HTML, CSS and JavaScript."
---

# Contact

My link page at **[contact.errornoslash.be](https://contact.errornoslash.be/en/)**: every way to reach me, on one screen. Like the [personal website](personal-website.md) it's **plain HTML, CSS and JavaScript** with **no build step**, in the same black-and-white style.

!!! info "Repository"
    [github.com/ErrorNoSlash/Contact](https://github.com/ErrorNoSlash/Contact) · vanilla HTML, CSS and JS · GitHub Pages

## The pages

| Page | What it is |
| ---- | ---------- |
| `index.html` | the link page: a big title, my local time, the portrait and six links |
| `404.html` | any address that doesn't exist, with the path that was typed |
| `mail.html` | for visitors without a mail app: the address and a few open-source mail apps |
| `noscript.html` | shown when JavaScript is off; every link still works |

## The links

| # | Link | Goes to |
| - | ---- | ------- |
| 01 | website | [hello.errornoslash.be](https://hello.errornoslash.be/en/) |
| 02 | blog | [blog.errornoslash.be](https://blog.errornoslash.be/) |
| 03 | github | [@ErrorNoSlash](https://github.com/ErrorNoSlash) |
| 04 | gitlab | [@ErrorN0Slash](https://gitlab.com/ErrorN0Slash/) |
| 05 | mastodon | [@slashy@mastodon.social](https://mastodon.social/@slashy) |
| 06 | mail | [dias.stas@pm.me](mailto:dias.stas@pm.me) |

## Structure

```
Contact/
├── index.html          # the link page
├── 404.html            # a missing address
├── mail.html           # for visitors without a mail app
├── noscript.html       # for visitors without JavaScript
├── fonts/              # Archivo and Sometype Mono, served from the site itself
├── images/             # the portrait in two widths, icons, the share image
├── styles/style.css    # fonts, colours, layout, movement
├── assets/words.txt    # every text in English and Dutch
└── scripts/            # one small file per feature
    ├── shared/         # on more than one page
    └── home/           # only the link page
```

## Features

- **Always one screen**: nothing scrolls, from small phones to 4K.
- **A title of squares** that fly in and make room for the mouse.
- **My time**: a clock for Belgium, how far it is from yours, and a square for every hour of the day.
- **A led board** with scrolling text, and a **liquid portrait**.
- **Link rows** fill from the edge the mouse comes in, and the badge in the button grows.
- **Dutch and English**: the site opens in Dutch, the `en` button goes to English. Every text and its translation sit in `assets/words.txt`, see [Two languages](personal-website.md#two-languages); here the pages in the repo are the English ones.
- **Dark and light**, with an icon that turns from a sun into a moon.
- **A page transition** of squares, and a preloader that only shows once per browser.
- **A signature** in the footer that writes itself.
- **Verified on Mastodon** through `rel="me"` links.

Most of this is shared with the portfolio, see [Shared with the other sites](personal-website.md#shared-with-the-other-sites).

## Running it

No build step while working. Open `index.html`, or serve the folder and visit `http://localhost:8000`:

```fish
python3 -m http.server 8000
```

Every push goes to GitHub Pages; the deploy only adds the Dutch pages (`assets/languages.py`) and makes the scripts and styles smaller (`assets/pack.py`). The custom domain is a `CNAME` record, `contact` → `errornoslash.github.io`.

## Customizing

| To change | Edit |
| --------- | ---- |
| the links | the `.link-row` links in `index.html`, `noscript.html` and `404.html` |
| the mail address | the links above, and `mail.html` |
| a text | the page (English), and the same line with its translation in `assets/words.txt` |
| the tab title | `tabCommands` at the top of `scripts/home/tabTitle.js` |
| the profile picture | `images/pfp-480.webp` and `images/pfp-1020.webp` |
| colours and lines | the CSS variables at the top of `styles/style.css` |
