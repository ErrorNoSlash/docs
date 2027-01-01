---
share: Contact
description: "Hoe mijn linkpagina gebouwd is in gewone HTML, CSS en JavaScript."
---

# Contact

Mijn linkpagina op **[contact.errornoslash.be](https://contact.errornoslash.be)**: elke manier om me te bereiken, op één scherm. Net als de [persoonlijke website](personal-website.md) is het **gewone HTML, CSS en JavaScript**, **zonder buildstap**, in dezelfde zwart-witte stijl.

!!! info "Repo"
    [github.com/ErrorNoSlash/Contact](https://github.com/ErrorNoSlash/Contact) · HTML, CSS en JS · GitHub Pages

## De pagina's

| Pagina | Wat het is |
| ---- | ---------- |
| `index.html` | de linkpagina: een grote titel, mijn lokale tijd, het portret en zes links |
| `404.html` | elk adres dat niet bestaat, met het pad dat getypt werd |
| `mail.html` | voor bezoekers zonder mail-app: het adres en een paar open-source mail-apps |
| `noscript.html` | als JavaScript uit staat; elke link blijft werken |

## De links

| # | Link | Gaat naar |
| - | ---- | ------- |
| 01 | website | [hello.errornoslash.be](https://hello.errornoslash.be/) |
| 02 | blog | [blog.errornoslash.be](https://blog.errornoslash.be/nl/) |
| 03 | github | [@ErrorNoSlash](https://github.com/ErrorNoSlash) |
| 04 | gitlab | [@ErrorN0Slash](https://gitlab.com/ErrorN0Slash/) |
| 05 | mastodon | [@slashy@mastodon.social](https://mastodon.social/@slashy) |
| 06 | mail | [dias.stas@pm.me](mailto:dias.stas@pm.me) |

## Structuur

```
Contact/
├── index.html          # de linkpagina
├── 404.html            # een adres dat niet bestaat
├── mail.html           # voor bezoekers zonder mail-app
├── noscript.html       # voor bezoekers zonder JavaScript
├── fonts/              # Archivo en Sometype Mono, van de site zelf
├── images/             # het portret in twee breedtes, iconen, de deelafbeelding
├── styles/style.css    # lettertypes, kleuren, indeling, beweging
├── assets/words.txt    # elke tekst in het Engels en het Nederlands
└── scripts/            # één klein bestand per onderdeel
    ├── shared/         # op meer dan één pagina
    └── home/           # alleen de linkpagina
```

## Wat het kan

- **Altijd één scherm**: niets scrolt, van kleine telefoons tot 4K.
- **Een titel uit vierkantjes** die binnenvliegen en plaats maken voor de muis.
- **Mijn tijd**: een klok voor België, hoeveel ze verschilt van die van jou, en een vierkantje voor elk uur van de dag.
- **Een ledbord** met lopende tekst, en een **vloeibaar portret**.
- **De rijen met links** vullen zich vanaf de kant waar de muis binnenkomt, en het plaatje in de knop groeit.
- **Nederlands en Engels**: de site opent in het Nederlands, de knop `en` gaat naar het Engels. Elke tekst staat met zijn vertaling in `assets/words.txt`, zie [Twee talen](personal-website.md#two-languages); hier zijn de pagina's in de repo Engels.
- **Donker en licht**, met een icoon dat van een zon naar een maan draait.
- **Een overgang** van vierkantjes tussen pagina's, en een preloader die je maar één keer per browser ziet.
- **Een handtekening** in de footer die zichzelf schrijft.
- **Bevestigd op Mastodon** met `rel="me"`-links.

Het meeste hiervan is gedeeld met het portfolio, zie [Gedeeld met de andere sites](personal-website.md#shared-with-the-other-sites).

## Zelf draaien

Geen buildstap tijdens het werken. Open `index.html`, of start een servertje in de map en ga naar `http://localhost:8000`:

```fish
python3 -m http.server 8000
```

Elke push gaat naar GitHub Pages; de deploy voegt alleen de Nederlandse pagina's toe (`assets/languages.py`) en maakt de scripts en stijlen kleiner (`assets/pack.py`). Het eigen domein is een `CNAME`-record, `contact` → `errornoslash.github.io`.

## Aanpassen

| Wat je wil veranderen | Waar |
| --------- | ---- |
| de links | de `.link-row`-links in `index.html`, `noscript.html` en `404.html` |
| het mailadres | de links hierboven, en `mail.html` |
| een tekst | de pagina (Engels), en dezelfde regel met zijn vertaling in `assets/words.txt` |
| de titel van het tabblad | `tabCommands` bovenaan `scripts/home/tabTitle.js` |
| de profielfoto | `images/pfp-480.webp` en `images/pfp-1020.webp` |
| kleuren en lijnen | de CSS-variabelen bovenaan `styles/style.css` |
