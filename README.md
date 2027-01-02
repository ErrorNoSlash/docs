<picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/banner-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/banner-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg"><img src="assets/banner-light.svg" alt="Documentation - project write-ups at docs.errornoslash.be" width="100%"></picture>

<p align="center">
  <picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/motd-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/motd-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/motd-dark.svg"><img src="assets/motd-light.svg" alt="Project write-ups that outgrew their READMEs end up here." width="100%"></picture>
</p>

<p align="center">
  <a href="https://docs.errornoslash.be"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/link-docs-dark.svg"><img src="assets/link-docs-light.svg" alt="docs" height="40"></picture></a>
  <a href="https://github.com/ErrorNoSlash/docs/actions/workflows/docs.yml"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/link-deploys-dark.svg"><img src="assets/link-deploys-light.svg" alt="deploys" height="40"></picture></a>
  <a href="https://zensical.org"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/link-zensical-dark.svg"><img src="assets/link-zensical-light.svg" alt="zensical" height="40"></picture></a>
</p>

<p align="center">
  <picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/terminal-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/terminal-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/terminal-dark.svg"><img src="assets/terminal-light.svg" alt="A terminal running ls ~/docs, less, grep, zensical build and git push" width="100%"></picture>
</p>

---

## ✳︎ Pages

<p align="center">
  <a href="https://docs.errornoslash.be/personal-website/"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/page-website-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/page-website-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/page-website-dark.svg"><img src="assets/page-website-light.svg" alt="website: the portfolio, four screens, no build step" width="50%"></picture></a><a href="https://docs.errornoslash.be/contact/"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/page-contact-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/page-contact-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/page-contact-dark.svg"><img src="assets/page-contact-light.svg" alt="contact: the link page and its little terminal" width="50%"></picture></a><br><a href="https://docs.errornoslash.be/blog/"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/page-blog-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/page-blog-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/page-blog-dark.svg"><img src="assets/page-blog-light.svg" alt="blog: zola, the terminus theme and my own look" width="50%"></picture></a><a href="https://docs.errornoslash.be/slashyos/"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/page-slashyos-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/page-slashyos-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/page-slashyos-dark.svg"><img src="assets/page-slashyos-light.svg" alt="slashyos: my nixos flake for desktop and laptop" width="50%"></picture></a><br><a href="https://docs.errornoslash.be/homelab/"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/page-homelab-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/page-homelab-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/page-homelab-dark.svg"><img src="assets/page-homelab-light.svg" alt="homelab: nixos, docker, sops and tailscale" width="50%"></picture></a><a href="https://docs.errornoslash.be/ds-network/"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/page-network-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/page-network-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/page-network-dark.svg"><img src="assets/page-network-light.svg" alt="network: the minecraft network and its whitelist" width="50%"></picture></a>
</p>

## ✳︎ How it works

<p align="center">
  <a href="https://docs.errornoslash.be"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/how-it-works-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/how-it-works-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/how-it-works-dark.svg"><img src="assets/how-it-works-light.svg" alt="how-it-works.md: markdown in docs/, built by Zensical in GitHub Actions, the look of my other sites, deployed to GitHub Pages" width="100%"></picture></a>
</p>

## ✳︎ zensical.toml

<p align="center">
  <picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/zensical-toml-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/zensical-toml-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/zensical-toml-dark.svg"><img src="assets/zensical-toml-light.svg" alt="zensical.toml: the site name, the fonts, the menu as a file tree, the colours and the features" width="100%"></picture>
</p>

<details>
<summary>✳︎ Run it locally</summary>

<br>

Zensical is one Python package. Serve the site with live reload at `http://localhost:8000`:

```fish
pip install zensical
zensical serve
```

`zensical build --clean` writes the finished site to `site/`, which is what GitHub Actions publishes after four small steps: `assets/dutch.py` builds the Dutch pages (`nl/`) to `site/nl`, `assets/harden.py` closes the pages off, `assets/diagrams.py` draws the diagrams into the pages (so nobody loads the 1.6 MB library), and `assets/pack.py` makes the scripts and styles small.

</details>

<details>
<summary>✳︎ Add a page</summary>

<br>

1. **Write it** as `docs/<project>.md`, in an editor or in [Pages CMS](https://pagescms.org) (it opens the docs as plain Markdown, `.pages.yml`). Start with a `# Title`, a short intro and a `!!! info "Repository"` box, like the other pages. The Dutch one goes in `nl/` under the same name; without it the Dutch site shows the English page.
2. **Put it in the menu**: add `{ "<project>.md" = "<project>.md" }` to `nav` in `zensical.toml`, under its folder (`websites`, `systems` or `servers`). The menu shows it as a file on the line.
3. **Give it a card** on the welcome page (`docs/index.md`), and a card here: add it to `pages` in the `SITE` block at the top of [`assets/build.py`](assets/build.py) and run `python3 assets/build.py`.
4. **Push.** GitHub Actions builds and deploys it in about a minute.

</details>

<details>
<summary>✳︎ Customize</summary>

<br>

| to change | edit |
| --- | --- |
| the pages | `docs/*.md` in English, `nl/*.md` in Dutch (the same file names) |
| the menu and its order | `nav` in `zensical.toml` |
| colours, fonts, lines, the outline and the grep box | `docs/stylesheets/extra.css` |
| the menu outline (left) | `docs/javascripts/outline.js` |
| the dot in "on this page" (right) | `docs/javascripts/dotTabs.js` |
| the preloader, cursor and rotate notice | `overrides/main.html` (their scripts in `docs/javascripts/`) |
| page not found, no mail app | `overrides/404.html`, `docs/mail.md` |
| the footer bar | `overrides/partials/copyright.html` and FOOTER in `extra.css` |
| the search panel's look | `docs/javascripts/search.js` |
| the title and text of a shared link | `share` and `description` at the top of each `docs/*.md` |
| the share image | `docs/assets/social-card.png` (1200×630) |
| this README's cards | the `SITE` block in `assets/build.py`, then `python3 assets/build.py` |

</details>

<details>
<summary>✳︎ Structure</summary>

<br>

```
.
├── zensical.toml              # site config: name, menu, theme, palette, features
├── .pages.yml                 # Pages CMS: the docs as plain Markdown
├── .github/workflows/docs.yml # build and deploy on every push to main
├── overrides/
│   ├── 404.html               # a missing address
│   ├── main.html              # the covers, cursor and notices of my other sites
│   ├── partials/alternate.html # the button to the other language
│   └── partials/copyright.html # the name and year in the footer bar
├── nl/                        # the same pages in Dutch
├── docs/
│   ├── index.md               # the welcome page, a card per project
│   ├── personal-website.md    # the portfolio
│   ├── contact.md             # the contact page
│   ├── blog.md                # the blog
│   ├── slashyos.md            # SlashyOS
│   ├── homelab.md             # the home server
│   ├── ds-network.md          # the Minecraft network, ds-players.md and ds-admins.md explain it to them
│   ├── mail.md                # for visitors without a mail app
│   ├── stylesheets/extra.css  # the look of my other sites on zensical's layout
│   ├── javascripts/
│   │   ├── firstPaint.js      # runs first: the saved theme, and how long the preloader takes
│   │   ├── pageCover.js       # the cover over a page and how it moves (shared)
│   │   ├── pageFlip.js        # the squares between two pages (shared)
│   │   ├── pageTransition.js  # opens the next page under them (shared)
│   │   ├── loading.js         # how a preloader counts (shared)
│   │   ├── preloader.js       # the tiles (shared)
│   │   ├── cursor.js          # the small cursor (shared with the blog)
│   │   ├── theme.js           # the theme button, its icon turns from a sun into a moon
│   │   ├── helpers.js, lenis.min.js, smoothScroll.js, themeReveal.js, copy.js, mailHint.js  # as on my other sites
│   │   ├── textRoll.js, hoverFill.js, goo.js  # the hover effects and the drops
│   │   ├── outline.js         # the menu as a file tree with an arrow (left)
│   │   ├── readPercent.js     # its title says how much you have read
│   │   ├── growing.js         # a box that grows out of its button (shared)
│   │   ├── menuMorph.js       # the menus that do that (shared with the blog)
│   │   ├── dotTabs.js         # the dot in "on this page" (right)
│   │   ├── search.js          # the search panel in the site's look
│   │   └── docs.js            # the footer year and the file name in "on this page"
│   └── assets/                # logo, favicon, share card, fonts
└── assets/                    # this README's SVGs and build.py (fonts in src/), and the steps of the deploy
```

</details>

<details>
<summary>✳︎ How this README works</summary>

<br>

No widgets, no third-party cards. Like the [mc-site](https://github.com/ErrorNoSlash/mc-site) README, the banner and the terminal are hand-written SVGs, animated with SMIL and a little CSS, in a dark and a light version that follow your system theme, and a narrow version for phones. The fonts of the previous design (Outfit and Space Mono) are embedded in each one, only the letters they need.

| piece | what moves |
| --- | --- |
| **banner** | the DS blocks pop in and flicker, the prompt types commands in the docs folder, the title glitches, the marquee scrolls over graph paper |
| **terminal** | types five commands and prints their output, then starts over |
| **the rest** | the motd, the page cards, `how-it-works.md`, `zensical.toml` and the buttons rise in once, the cursors blink |

They're generated by [`assets/build.py`](assets/build.py) (Python 3 and `fonttools`), the same file as in the portfolio, Contact and blog repos: only its `SITE` block at the top is this README's. Change the words there and run `python3 assets/build.py`.

Fonts: [Outfit](https://github.com/Outfitio/Outfit-Fonts) and [Space Mono](https://github.com/googlefonts/spacemono), both SIL Open Font License 1.1 (licences in `assets/src/`). The site itself uses Archivo and Sometype Mono (licences in `docs/assets/fonts/`).

</details>

---

<p align="center">
  <a href="https://contact.errornoslash.be"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/footer-copy-dark.svg"><img src="assets/footer-copy-light.svg" alt="©Dias Stas" height="44"></picture></a>
  <a href="https://hello.errornoslash.be"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/footer-website-dark.svg"><img src="assets/footer-website-light.svg" alt="website" height="44"></picture></a>
  <a href="https://blog.errornoslash.be"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/footer-blog-dark.svg"><img src="assets/footer-blog-light.svg" alt="blog" height="44"></picture></a>
  <a href="https://contact.errornoslash.be"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/footer-contact-dark.svg"><img src="assets/footer-contact-light.svg" alt="contact" height="44"></picture></a>
  <a href="https://gitlab.com/ErrorN0Slash"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/footer-gitlab-dark.svg"><img src="assets/footer-gitlab-light.svg" alt="gitlab" height="44"></picture></a>
  <a href="https://mastodon.social/@slashy" rel="me"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/footer-mastodon-dark.svg"><img src="assets/footer-mastodon-light.svg" alt="mastodon" height="44"></picture></a>
</p>

## Security

Every page only loads files of this site and only runs its own scripts: after the build, `assets/harden.py` writes that policy into each page and marks the tables and the notes in code, for phones. The diagrams are drawn by then too (`assets/diagrams.py`), with the copy of mermaid in `docs/assets`; without that step the browser draws them when you come near one. `zensical serve` works without it. The build installs exact versions with their fingerprints (`.github/requirements.txt`); a new Zensical comes in through a Dependabot pull request.
