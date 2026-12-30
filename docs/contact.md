---
share: Contact
description: "How my link page is built in plain HTML, CSS and JavaScript."
---

# Contact

My link-in-bio page at **[contact.errornoslash.be](https://contact.errornoslash.be)**: every way to reach me, in one place. Like the [personal website](personal-website.md) it's **plain HTML, CSS and JavaScript** with **no build step**, in the same black-and-white brutalist style, plus a small **terminal** to browse the links by typing.

!!! info "Repository"
    [github.com/ErrorNoSlash/Contact](https://github.com/ErrorNoSlash/Contact) · vanilla HTML, CSS and JS · GitHub Pages

## The pages

| Page | What it is |
| ---- | ---------- |
| `index.html` | the link page: a big title, the portrait, a name card and six link rows |
| `shell.html` | a small terminal to browse the same links by typing |
| `noscript.html` | shown when JavaScript is off; every link still works |
| `404.html` | any address that doesn't exist: a terminal window with the path that was typed |
| `mail.html` | for visitors without a mail app: the address and a few open-source mail apps |

## The links

| # | Link | Goes to |
| - | ---- | ------- |
| 01 | website | [hello.errornoslash.be](https://hello.errornoslash.be/) |
| 02 | blog | [blog.errornoslash.be](https://blog.errornoslash.be/) |
| 03 | github | [@ErrorNoSlash](https://github.com/ErrorNoSlash) |
| 04 | gitlab | [@ErrorN0Slash](https://gitlab.com/ErrorN0Slash/) |
| 05 | mastodon | [@slashy@mastodon.social](https://mastodon.social/@slashy) |
| 06 | mail | [dias.stas@pm.me](mailto:dias.stas@pm.me) |

## Structure

```
Contact/
├── index.html          # the link page
├── shell.html          # the terminal
├── noscript.html       # for visitors without JavaScript
├── 404.html            # a missing address
├── mail.html           # for visitors without a mail app
├── fonts/              # Outfit and Space Mono, served from the site itself
├── images/             # the portrait in two widths, icons, the link preview
├── styles/
│   ├── style.css       # fonts, colours, layout, transitions
│   └── window.css      # the single window of noscript, 404 and mail (shared with the portfolio)
└── scripts/
    ├── links.js        # every link, once: the shell and the links panel read from here
    ├── panels.js       # fills the who? and links? panels
    └── ...             # cursor, preloader, curtain, title, marquee, tab title
```

## Features

### :lucide-palette: Look

- **A brutalist grid**: the whole page is one sheet of bordered rows.
- **A huge title** with its letters spread across the row and two sliced echoes on top.
- **Two fonts, two colours**: Outfit and Space Mono, black and white, light or dark following the system.

### :lucide-mouse-pointer-2: Moving around

- **Link rows** fill with a circle when you point at them.
- **A possessed portrait**: moving over the photo turns it into flickering terminal symbols.
- **The name card** lifts with a hard shadow, a spotlight follows the pointer and the asterisk spins.
- **Panels**: `who?` and `links?` dim the page and open a panel; close it with the button, ++esc++ or a click outside.
- **A curtain** wipes between the link page and the shell, after a preloader that only shows once per browser.

### :lucide-square-terminal: The shell

| Command | Does |
| ------- | ---- |
| `help` | shows every command |
| `ls` | lists the links (click or tap one to open it) |
| `open <n/name>` | opens a link, e.g. `open 2` or `open github` |
| `whoami` | who runs this page |
| `home` | back to the link page |
| `clear` | clears the screen |

### :lucide-smartphone: Phones

- The layout adapts from small phones to wide screens.
- A **menu pill** opens a terminal-style menu with the shell and the links as a row of icons.
- A phone turned sideways gets a "turn your phone upright" screen, in pure CSS.
- No custom cursor on touch screens.

### :lucide-puzzle: Extras

- **Verified on Mastodon** through `rel="me"` links.
- **Link previews** with Open Graph tags and a 1200×630 image.
- **The footer year** updates itself.

## Running it

No build step. Open `index.html`, or serve the folder and visit `http://localhost:8000`:

```fish
python3 -m http.server 8000
```

Every push is live on GitHub Pages; the custom domain is a `CNAME` record, `contact` → `errornoslash.github.io`.

## Customizing

| To change | Edit |
| --------- | ---- |
| the links | `scripts/links.js` **and** the links in `index.html`, `shell.html`, `noscript.html` and `404.html` |
| the mail address | the links above, and `mail.html` |
| the tab title | `tabCommands` at the top of `scripts/tabTitle.js` |
| the profile picture | `images/pfp-480.webp` and `images/pfp-1020.webp` |
| colours and lines | the CSS variables at the top of `styles/style.css` |
