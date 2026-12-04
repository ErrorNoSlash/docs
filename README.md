<div align="center">

<img src="assets/banner.svg" alt="docs" width="100%">

Live at **[docs.errornoslash.be](https://docs.errornoslash.be)**

Project write-ups that outgrow their READMEs end up here.

</div>

---

## What's inside

| Section | Description |
|-|-|
| [Welcome](https://docs.errornoslash.be) | Landing page and project index |
| [Personal website](https://docs.errornoslash.be/personal-website/) | My portfolio at hello.errornoslash.be |
| [Contact](https://docs.errornoslash.be/contact/) | My link-in-bio page at contact.errornoslash.be |
| [Blog](https://docs.errornoslash.be/blog/) | My Zola blog at blog.errornoslash.be |
| [SlashyOS](https://docs.errornoslash.be/slashyos/) | My multi-host NixOS flake configuration |
| [Homelab](https://docs.errornoslash.be/homelab/) | My home server: NixOS, Docker, sops, Tailscale |
| [DS Network](https://docs.errornoslash.be/ds-network/) | My Minecraft network and its whitelist |

More sections land here as projects mature.

## Stack

- [**Zensical**](https://zensical.org) — static site generator from the Material for MkDocs team
- **GitHub Actions** → **GitHub Pages** — every push to `main` rebuilds and deploys automatically
- **Cloudflare DNS** — `docs.errornoslash.be` → GitHub Pages

## Structure

```
├── zensical.toml              # site config, theme, palette
├── .github/workflows/docs.yml # build & deploy pipeline
├── overrides/
│   ├── main.html              # adds the preloader, cursor and rotate notice of my other sites
│   └── partials/copyright.html # the name and year in the footer bar
└── docs/
    ├── index.md               # welcome page
    ├── personal-website.md    # the portfolio
    ├── contact.md             # the contact page
    ├── blog.md                # the blog
    ├── slashyos.md            # SlashyOS documentation
    ├── homelab.md             # the home server
    ├── ds-network.md          # the Minecraft network
    ├── stylesheets/extra.css  # the look of my other sites on zensical's layout
    ├── javascripts/
    │   ├── preloader.js       # the blog's preloader (unchanged copy)
    │   ├── cursor.js          # the blog's cursor (unchanged copy)
    │   ├── theme.js           # the theme switch, as a circle like on my other sites
    │   ├── search.js          # the search panel in the site's look
    │   └── docs.js            # the year in the footer bar
    └── assets/                # logo, favicon, banner, fonts
```
