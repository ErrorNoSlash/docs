---
share: Blog
description: "Hoe mijn blog gebouwd is met Zola en het thema Terminus."
---

# Blog

Mijn blog op **[blog.errornoslash.be](https://blog.errornoslash.be/nl/)**, waar ik schrijf over de projecten die ik maak. Hij is gebouwd met **[Zola](https://www.getzola.org)**, een generator voor statische sites die uit één programma bestaat, op het thema **[Terminus](https://github.com/ebkalderon/terminus)** met mijn eigen kleuren en lettertypes erover. Posts zijn **Markdown**, geschreven in mijn editor of in **Pages CMS**, en elke push naar `main` gaat online met **GitHub Actions**.

!!! info "Repo"
    [github.com/ErrorNoSlash/blog](https://github.com/ErrorNoSlash/blog) · Zola 0.22 · thema Terminus · GitHub Pages

## Posts tot nu toe

| Post | Over |
| ---- | ----- |
| [Hoe ik deze blog bouwde](https://blog.errornoslash.be/nl/blog/how-i-built-this-blog/) | Zola, het thema en de deploy |
| [Hoe ik mijn contactsite opnieuw ontwierp](https://blog.errornoslash.be/nl/blog/redesign-contact/) | het nieuwe ontwerp van de contactsite |
| [Binnenin mijn vernieuwde homelab](https://blog.errornoslash.be/nl/blog/redesign-homelab-v1/) | het [homelab](homelab.md) |

## Structuur

```
blog/
├── zola.toml           # instellingen: taxonomieën, feeds, zoeken, menu, socials
├── content/
│   ├── blog/           # de posts, een Markdown-bestand per taal
│   ├── archive/        # elke post per jaar
│   └── projects/       # de pagina met projecten
├── templates/          # mijn kopieën van een paar templates van het thema (Zola neemt die)
├── static/
│   ├── css/            # custom-palette.css (kleuren) en errornoslash.css (al de rest)
│   ├── fonts/          # Archivo en Sometype Mono
│   └── js/             # de themakiezer, de preloader, de cursor en de hovers
├── syntaxes/           # het kleurenthema monokai-classic voor code
├── themes/terminus/    # het thema, als git-submodule: nooit zelf aangepast
├── .pages.yml          # Pages CMS: welke velden een post heeft
└── .github/workflows/  # bouwen en online zetten
```

## Het thema, zonder het aan te raken

Terminus is een **git-submodule** en blijft zoals het is. Alles wat van mij is, staat ernaast, en **Zola kiest een bestand van de site boven dat van het thema op hetzelfde pad**. Een kopie in `templates/` of `static/` vervangt dus stil die van het thema.

| Bestand | Doet |
| ---- | ---- |
| `static/css/custom-palette.css` | de kleuren van de twee schema's |
| `static/css/errornoslash.css` | lettertypes, header, kaders, posts, code, footer, preloader en cursor |
| `static/js/theme-switcher.js` | de themakiezer, met alleen mijn twee schema's en een icoon dat van een zon naar een maan draait |
| `static/js/helpers.js`, `cursor.js`, `themeReveal.js`, `copy.js` | dezelfde bestanden als op mijn [andere sites](personal-website.md#shared-with-the-other-sites) |
| `static/images/blog-cover.png` | de deelafbeelding |
| `templates/base.html` | de basis van het thema, plus de lettertypes, de preloader en de cursor |
| `templates/partials/menu.html` | het menu, plus de knop naar de andere taal |
| `templates/partials/footer.html` | de socials als vierkante vakjes en de copyrightbalk |
| `templates/page.html` | een nettere "meer posts": één kaart voor de nieuwere post, één voor de oudere |

!!! warning "Het thema bijwerken"
    Vergelijk na `git submodule update --remote themes/terminus` de vervangen bestanden (`static/js/theme-switcher.js` en alles in `templates/`) met de nieuwe versies van het thema, voor het geval die veranderd zijn.

### Kleuren

| Schema | Achtergrond | Tekst |
| ------ | ---------- | ---- |
| `errorno-dark` (standaard) | `#040507` | `#ececec` |
| `errorno-light` | `#e4e4e4` | `#1a1a1a` |

De stijl past bij de [persoonlijke website](personal-website.md) en de [contactpagina](contact.md): Sometype Mono voor tekst en code, Archivo voor titels, vierkante kaders met weinig lijnen, maar een paar ronde dingen (de themaknop, *lees meer* en de footerbalk), dezelfde preloader bij een eerste bezoek, dezelfde vierkantjes tussen pagina's en dezelfde ronde cursor op desktop.

## Wat het kan

- :lucide-languages: **Engels en Nederlands**: Engels is de standaard, dezelfde pagina in het Nederlands staat onder `/nl/`.
- :lucide-search: **Zoeken** in elke post, met een index die Zola maakt.
- :lucide-tag: **Tags en categorieën**, elk met een eigen pagina en een eigen feed.
- :lucide-rss: **RSS/Atom-feeds** voor de hele blog.
- :lucide-info: **Meldingen zoals op GitHub** in posts (`> [!NOTE]`, `> [!WARNING]`, …), emoji, voetnoten onderaan.
- :lucide-image: **Afbeeldingen in vijf breedtes**, die pas laden als je ze nodig hebt.
- :lucide-sun-moon: **Een themakiezer** in het menu, onthouden per browser.

## Een post schrijven

Zet een Markdown-bestand in `content/blog/`, of open de repo in **[Pages CMS](https://pagescms.org)**. Dat leest `.pages.yml` en geeft elke post een formulier: titel, slug (de bestandsnaam en het adres), datum en tags. Afbeeldingen komen in `static/images`.

```toml
+++
title = "titel van de post"
date = 2026-07-21
[taxonomies]
tags = ["nix", "zola"]
+++

Hier komt de tekst.
```

De Nederlandse versie is hetzelfde bestand met `.nl.md` aan het einde en dezelfde slug: `mijn-post.md` en `mijn-post.nl.md`. Een post zonder Nederlandse versie staat alleen in de Engelse lijst. De woorden rond de posts (*lees meer*, *oudere posts*) staan in `zola.toml`, onder `[translations]` en `[languages.nl.translations]`.

## Zelf draaien

Kloon **met het thema**, anders weigert Zola te bouwen:

```fish
git clone --recurse-submodules https://github.com/ErrorNoSlash/blog
cd blog
nix develop <flake>#zola    # een shell met zola erin
zola serve                  # herlaadt vanzelf op http://127.0.0.1:1111
```

## Online zetten

Elke push naar `main` start de workflow **Blog**: haal de repo op met zijn submodule, installeer de vastgezette Zola-versie, `zola build`, maak van de scripts en stijlen van elke pagina één klein bestand (`assets/pack.py`), en publiceer `public/` op GitHub Pages.
