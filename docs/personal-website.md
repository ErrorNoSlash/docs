---
share: Personal website
description: "How my portfolio is built in plain HTML, CSS and JavaScript, without a build step."
---

# Personal website

My portfolio at **[hello.errornoslash.be](https://hello.errornoslash.be/en/)**: who I am, what I build and how to reach me. It's **plain HTML, CSS and JavaScript** with **no build step** and no framework, in a **neobrutalist** style: square blocks, two fonts, black, white and grey.

!!! info "Repository"
    [github.com/ErrorNoSlash/portfolio](https://github.com/ErrorNoSlash/portfolio) · vanilla HTML, CSS and JS · GitHub Pages

## The pages

The home page is **four full screens** you scroll through:

| # | Screen | What's on it |
| - | ------ | ------------ |
| 01 | **landing** | my name from edge to edge, and an astronaut on the moon made of thousands of blocks |
| 02 | **projecten** | every project as a bar that opens near the mouse; on phones three cards |
| 03 | **over** | the portrait, the story, skills and what I'm doing now |
| 04 | **contact** | `Zeg hallo`, a mail window, my address, a status and the socials |

Next to it:

- **`pages/projects/`**, a carousel and a list of every project, with buttons to show one kind (web, systeem, server).
- **A page per project**, all built the same: the story, a window with the project next to its features, the numbers, how it works, the details and the links.
- **`404.html`**, **`noscript.html`** and **`mail.html`**, for a missing address, no JavaScript and no mail app.

## Structure

```
portfolio/
├── index.html          # the four screens
├── pages/projects/     # every project, and one page per project
├── 404.html            # a missing address, with the path that was typed
├── noscript.html       # for visitors without JavaScript
├── mail.html           # for visitors without a mail app
├── fonts/              # Archivo and Sometype Mono, served from the site itself
├── images/             # photos in a few widths, and the share images in cards/
├── styles/style.css    # fonts, colours, layout, movement
├── assets/words.txt    # every text in Dutch and English
└── scripts/            # one small file per feature
    ├── shared/         # on more than one page
    ├── home/           # only the home page
    └── projects/       # the project pages
```

## Features

### :lucide-palette: Look

- **Built from blocks**: the astronaut, the portrait, the edges between sections and the page transition are all squares.
- **Dark and light**: dark is the default. The icon turns from a sun into a moon while the new colours grow out of the button.
- **Pictures are grey** until you point at them. Phones can't point, so there they're always in colour.

### :lucide-mouse-pointer-2: Moving around

- **Dutch and English**: the site opens in Dutch, the `en` button goes to the same page in English.
- **A nav that follows you**: the prompt types the command of the screen you're on and a row of bars shows how far you are. You can drag it too.
- **On phones** the nav folds into just that bar while you scroll down, and opens when you scroll up. The menu grows out of its button.
- **A page transition** of squares in about a second. The next page already starts loading when you point at a link.
- **A preloader** of tiles, only once per browser. The pictures, the fonts and the other pages come in while it plays.
- **Liquid pictures**: the mouse drags through the pixels and they flow back.
- **The tab title** types and deletes small commands, like a shell prompt.

### :lucide-sparkles: Small details

| Where | Detail |
| ----- | ------ |
| landing | the letters get wider near the mouse, and a click throws the astronaut apart |
| projecten | the bar near the mouse opens from a tall picture to a wide one, a second click goes to its page |
| over | the story lights up word by word while you scroll |
| contact | the mail window builds a `$ mail -s "…"` command as you type |
| footer | my signature writes itself |

### :lucide-gauge: Speed

- **Everything rests** when you can't see it or when the tab is hidden.
- **The astronaut** only redraws his flag while nothing else moves.
- **Full screens use `svh`**, so nothing jumps when a phone hides its address bar.
- The space for the pill or the buttons of a phone is only there **at the end of the page**.

### :lucide-puzzle: Extras

- **Verified on Mastodon**: the links carry `rel="me"`, so the profile shows the site with a check mark.
- **Share images**: a card of 1200×630 for the site and one for every project.
- The fonts are served from the site itself, no Google Fonts.

## Shared with the other sites

My sites look like one family because they share code. These files are the same on every site that has them:

| Shared | What it does | Used by |
| ------ | ------------ | ------- |
| `helpers.js` | the frame loop, easing, on screen or not | all five |
| `copy.js` | copy buttons | all five |
| `themeReveal.js` | the circle of new colours | portfolio, contact, blog, docs |
| `cursor.js` | the dot that follows the mouse | portfolio, contact (blog and docs have a smaller one) |
| `pageTransition.js` | opens the next page under a cover | all five |
| `pageFlip.js` | that cover: squares with the ds logo (DS Network has its own, `blockFlip.js`) | portfolio, contact, blog, docs |
| `card.js` | small cards | portfolio, contact, DS Network |
| `growing.js` | a box that grows out of its button and shrinks back | portfolio, contact, blog, docs |
| `popup.js`, `popupMorph.js` | menus that grow out of their button | portfolio, DS Network |
| `ledTicker.js`, `pixelDistortion.js`, `signature.js` | led text, liquid pictures, the signature | portfolio, contact |

```css
:root {
    --background: #040507;   /* light: #fafafa */
    --foreground: #ececec;   /* light: #0c0d0f */
    --line-color: #8a8a8a;   /* light: #6f6f6f */
}
```

## Running it

No build step while working. Serve the folder (needed for the 404 page and the live preview on the personal-website page) and open `http://localhost:8000`:

```fish
python3 -m http.server 8000
```

Every push goes to GitHub Pages; the deploy only adds the English pages (`assets/languages.py`) and makes the scripts and styles smaller (`assets/pack.py`). The custom domain is a `CNAME` record, `hello` → `errornoslash.github.io`, plus the `CNAME` file in the repo.

## Two languages

The pages in the repo are Dutch. `assets/words.txt` holds every text with its English version on the line below it, and the deploy uses it to write the English pages to `/en/`. A text without a translation stays Dutch and gives a warning in the workflow, so a push never fails on it. [Contact](contact.md) and the [DS Network](ds-network.md) site work the same way, there the pages in the repo are the English ones.

## Customizing

| To change | Edit |
| --------- | ---- |
| a project | its `.work-row` in `#projecten`, its page in `pages/projects/`, its row in `pages/projects/index.html` |
| the landing intro | the `.hero-foot` block in `#home` |
| the story and skills | the `.about` block in `#over` |
| a text | the page (Dutch), and the same line with its translation in `assets/words.txt` |
| the tab title | `tabCommands` at the top of `scripts/home/tabTitle.js` |
| the astronaut | the constants at the top of `scripts/home/heroParticles.js` |
| the page transition | `coverTime` and `uncoverTime` in `scripts/shared/pageFlip.js` |
| colours and lines | the CSS variables at the top of `styles/style.css` |

## Credits

Icons from [Phosphor Icons](https://phosphoricons.com). Fonts: [Archivo](https://github.com/Omnibus-Type/Archivo) and [Sometype Mono](https://github.com/googlefonts/sometype-mono), both SIL Open Font License 1.1. Many effects are plain JavaScript versions of components by Originkit; the full list is in the README.
