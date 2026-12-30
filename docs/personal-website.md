---
share: Personal website
description: "How my portfolio is built in plain HTML, CSS and JavaScript, without a build step."
---

# Personal website

My portfolio at **[hello.errornoslash.be](https://hello.errornoslash.be)**: who I am, what I build and how to reach me. It's **plain HTML, CSS and JavaScript** with **no build step** and no framework, in a **brutalist** style: one big grid of lines, two fonts, black and white.

!!! info "Repository"
    [github.com/ErrorNoSlash/portfolio](https://github.com/ErrorNoSlash/portfolio) · vanilla HTML, CSS and JS · GitHub Pages

## The pages

The home page is **four full screens** you scroll through:

| # | Screen | What's on it |
| - | ------ | ------------ |
| 01 | **landing** | a big title, a typed intro, a spinning ASCII donut and three "doors" |
| 02 | **projecten** | the projects as folders, each with a picture |
| 03 | **over** | the portrait on a pass, the story, skills, a `now.txt` note and the socials |
| 04 | **contact** | `ZEG HALLO`, a mail window, the address, a status window and the socials |

Next to it:

- **`pages/projects/`**, every project in one list, with pills to filter by kind (web, systeem, server). Projects with their own page link there; the others link to their site or to their page on this docs site.
- **A page per project**, which fits on one screen: the story and numbered features on the left, a window with the project on the right, links as cards at the bottom.
- **`404.html`**, **`noscript.html`** and **`mail.html`**: one terminal window each, with every link still working.

## Structure

```
portfolio/
├── index.html          # the four screens
├── pages/projects/     # the project list, and one page per project
├── 404.html            # a missing address: a terminal window with the path that was typed
├── noscript.html       # for visitors without JavaScript
├── mail.html           # for visitors without a mail app
├── fonts/              # Outfit and Space Mono, served from the site itself
├── images/             # photos in a few widths, the browser picks the one it needs
├── styles/
│   ├── style.css       # fonts, colours, layout, transitions
│   └── window.css      # the single window of 404, noscript and mail (shared with the contact site)
└── scripts/            # one small file per feature
```

## Features

### :lucide-palette: Look

- **Brutalist sheet**: every part of the page is a bordered row, with a sticky nav on top.
- **Neo-brutalist touches**: cards with hard shadows, tilted stickers, graph paper and tape.
- **Huge titles**: letters spread across the row with two sliced echoes; any word length fits.
- **Light and dark**, following the system theme.

### :lucide-mouse-pointer-2: Moving around

- **A nav that follows you**: the prompt types the command of the screen you're on, its pill lights up and a line fills while you scroll.
- **Soft snapping**: stop near the start of a screen and the page glides the rest of the way. It never pulls you back, and phones scroll freely.
- **A custom cursor**: a dot with a gliding ring that inverts on light and dark parts.
- **Possessed pictures**: moving over the portrait or the SlashyOS screenshot turns them into flickering terminal symbols.
- **A curtain** between pages, after a terminal-style preloader that only shows once per browser.
- **The tab title** types and deletes small commands, like a shell prompt.

### :lucide-sparkles: Small details

| Where | Detail |
| ----- | ------ |
| landing | the ASCII donut is drawn live and tilts towards your mouse |
| projecten | a folder lifts, pulls its paper out and fills in its number on hover |
| over | the pass swings, a spotlight follows the pointer, the asterisk spins |
| contact | the mail window builds a `$ mail -s "…"` command as you type |
| contact | a `$ dias --status` window shows my local time in Belgium |

### :lucide-smartphone: Every screen

- Tested on 4K, 1440p and 1080p at every Windows scale from 25% to 200%, and on phones from 320px wide up to iPads.
- On phones, a **menu pill** opens a terminal-style panel with every page and the socials; a phone turned sideways gets a "draai je telefoon rechtop" screen.
- The donut and the marquees **rest when you can't see them**, so slow laptops stay smooth.

### :lucide-puzzle: Extras

- **Verified on Mastodon**: the links carry `rel="me"`, so the profile shows the site with a check mark.
- **Link previews** with Open Graph tags and a 1200×630 image.
- The fonts are served from the site itself, no Google Fonts.

## Shared with the contact site

The portfolio and the [contact page](contact.md) look like one family because they share code: the same colours, fonts, footer, window style and several identical scripts.

| Shared | What it does |
| ------ | ------------ |
| `window.css` | the single terminal window of the 404, noscript and mail pages |
| `popup.js` | opens and closes the panels and the phone menu |
| `card.js`, `copy.js` | small cards and copy buttons |
| `cursor.js`, `preloader.js`, `pageTransition.js` | the cursor, the preloader and the curtain |

```css
:root {
    --black: #040507;
    --grey: #AEB5B8;
    --border: #525252;
}
```

## Running it

No build step. Serve the folder (needed for the 404 page and the live preview on the personal-website page) and open `http://localhost:8000`:

```fish
python3 -m http.server 8000
```

Every push is live on GitHub Pages. The custom domain is a `CNAME` record, `hello` → `errornoslash.github.io`, plus the `CNAME` file in the repo.

## Customizing

| To change | Edit |
| --------- | ---- |
| a project | its card in the `#projecten` screen, its page in `pages/projects/`, its row in `pages/projects/index.html` |
| the landing intro | the `.intro` block in `#home` (the typed line is `data-text` on `#typed-line`) |
| the story and skills | the `.about` block in `#over` |
| the tab title | `tabCommands` at the top of `scripts/tabTitle.js` |
| the donut | the constants at the top of `scripts/asciiDonut.js` |
| colours and lines | the CSS variables at the top of `styles/style.css` |

## Credits

Icons from [Phosphor Icons](https://phosphoricons.com). Fonts: [Outfit](https://github.com/Outfitio/Outfit-Fonts) and [Space Mono](https://github.com/googlefonts/spacemono), both SIL Open Font License 1.1.
