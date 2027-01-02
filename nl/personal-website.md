---
share: Persoonlijke website
description: "Hoe mijn portfolio gebouwd is in gewone HTML, CSS en JavaScript, zonder buildstap."
---

# Persoonlijke website

Mijn portfolio op **[hello.errornoslash.be](https://hello.errornoslash.be)**: wie ik ben, wat ik bouw en hoe je me bereikt. Het is **gewone HTML, CSS en JavaScript**, **zonder buildstap** en zonder framework, in een **neobrutalistische** stijl: vierkante blokken, twee lettertypes, zwart, wit en grijs.

!!! info "Repo"
    [github.com/ErrorNoSlash/portfolio](https://github.com/ErrorNoSlash/portfolio) · HTML, CSS en JS · GitHub Pages

## De pagina's

De homepagina bestaat uit **vier volle schermen** waar je doorheen scrolt:

| # | Scherm | Wat er staat |
| - | ------ | ------------ |
| 01 | **landing** | mijn naam van rand tot rand, en een astronaut op de maan uit duizenden blokken |
| 02 | **projecten** | elk project als een balk die opengaat bij de muis; op telefoons drie kaarten |
| 03 | **over** | het portret, het verhaal, wat ik kan en waar ik nu mee bezig ben |
| 04 | **contact** | `Zeg hallo`, een mailvenster, mijn adres, een status en de socials |

Daarnaast:

- **`pages/projects/`**, een carrousel en een lijst van elk project, met knoppen om één soort te tonen (web, systeem, server).
- **Een pagina per project**, allemaal op dezelfde manier: het verhaal, een venster met het project naast wat het kan, de cijfers, hoe het werkt, de details en de links.
- **`404.html`**, **`noscript.html`** en **`mail.html`**, voor een adres dat niet bestaat, zonder JavaScript en zonder mail-app.

## Structuur

```
portfolio/
├── index.html          # de vier schermen
├── pages/projects/     # elk project, en één pagina per project
├── 404.html            # een adres dat niet bestaat, met het pad dat getypt werd
├── noscript.html       # voor bezoekers zonder JavaScript
├── mail.html           # voor bezoekers zonder mail-app
├── fonts/              # Archivo en Sometype Mono, van de site zelf
├── images/             # foto's in een paar breedtes, en de deelafbeeldingen in cards/
├── styles/style.css    # lettertypes, kleuren, indeling, beweging
├── assets/words.txt    # elke tekst in het Nederlands en het Engels
└── scripts/            # één klein bestand per onderdeel
    ├── shared/         # op meer dan één pagina
    ├── home/           # alleen de homepagina
    └── projects/       # de projectpagina's
```

## Wat het kan

### :lucide-palette: Uiterlijk

- **Gebouwd uit blokken**: de astronaut, het portret, de randen tussen de delen en de overgang tussen pagina's zijn allemaal vierkantjes.
- **Donker en licht**: donker is de standaard. Het icoon draait van een zon naar een maan terwijl de nieuwe kleuren uit de knop groeien.
- **Foto's zijn grijs** tot je ze aanwijst. Op een telefoon kan dat niet, dus daar zijn ze altijd in kleur.

### :lucide-mouse-pointer-2: Rondkijken

- **Nederlands en Engels**: de site opent in het Nederlands, de knop `en` gaat naar dezelfde pagina in het Engels.
- **Een menu dat meeloopt**: de prompt typt het commando van het scherm waar je bent, en een rij streepjes toont hoe ver je zit. Je kan het ook verslepen.
- **Op telefoons** vouwt het menu dicht tot alleen die streepjes als je naar beneden scrolt, en open als je terug omhoog gaat. Het menu groeit uit zijn knop.
- **Een overgang** van vierkantjes tussen pagina's, in ongeveer een seconde. De volgende pagina begint al te laden als je een link aanwijst.
- **Een preloader** van tegels, maar één keer per browser. De foto's, lettertypes en andere pagina's komen binnen terwijl hij speelt.
- **Vloeibare foto's**: de muis trekt door de pixels en ze vloeien terug.
- **De titel van het tabblad** typt en wist kleine commando's, zoals een shell.

### :lucide-sparkles: Kleine details

| Waar | Detail |
| ----- | ------ |
| landing | de letters worden breder bij de muis, en een klik gooit de astronaut uit elkaar |
| projecten | de balk bij de muis gaat open van een smalle naar een brede foto, een tweede klik gaat naar de pagina |
| over | het verhaal licht woord per woord op terwijl je scrolt |
| contact | het mailvenster bouwt een commando `$ mail -s "…"` terwijl je typt |
| footer | mijn handtekening schrijft zichzelf |

### :lucide-gauge: Snelheid

- **Alles rust** als je het niet ziet of als het tabblad verborgen is.
- **De astronaut** hertekent alleen zijn vlag zolang er niets anders beweegt.
- **Volle schermen gebruiken `svh`**, dus niets verspringt als een telefoon zijn adresbalk verbergt.
- De ruimte voor de balk of de knoppen van een telefoon is er alleen **onderaan de pagina**.

### :lucide-puzzle: Extra's

- **Bevestigd op Mastodon**: de links hebben `rel="me"`, dus het profiel toont de site met een vinkje.
- **Deelafbeeldingen**: een kaart van 1200×630 voor de site en één voor elk project.
- De lettertypes komen van de site zelf, niet van Google Fonts.

## Gedeeld met de andere sites {#shared-with-the-other-sites}

Mijn sites lijken familie omdat ze code delen. Deze bestanden zijn hetzelfde op elke site die ze heeft:

| Gedeeld | Wat het doet | Gebruikt door |
| ------ | ------------ | ------- |
| `helpers.js` | de framelus, versnellingen, in beeld of niet | alle vijf |
| `copy.js` | kopieerknoppen | alle vijf |
| `themeReveal.js` | de cirkel met nieuwe kleuren | portfolio, contact, blog, docs |
| `cursor.js` | de stip die de muis volgt | portfolio, contact (blog en docs hebben een kleinere) |
| `pageTransition.js` | opent de volgende pagina onder een bedekking | alle vijf |
| `pageFlip.js` | die bedekking: vierkantjes met het ds-logo (DS Network heeft een eigen, `blockFlip.js`) | portfolio, contact, blog, docs |
| `card.js` | kleine kaarten | portfolio, contact, DS Network |
| `growing.js` | een vak dat uit zijn knop groeit en er weer in krimpt | portfolio, contact, blog, docs |
| `popup.js`, `popupMorph.js` | menu's die uit hun knop groeien | portfolio, DS Network |
| `ledTicker.js`, `pixelDistortion.js`, `signature.js` | ledtekst, vloeibare foto's, de handtekening | portfolio, contact |

```css
:root {
    --background: #040507;   /* licht: #fafafa */
    --foreground: #ececec;   /* licht: #0c0d0f */
    --line-color: #8a8a8a;   /* licht: #6f6f6f */
}
```

## Zelf draaien

Geen buildstap tijdens het werken. Start een servertje in de map (nodig voor de 404-pagina en het live voorbeeld op de pagina van de persoonlijke website) en open `http://localhost:8000`:

```fish
python3 -m http.server 8000
```

Elke push gaat naar GitHub Pages; de deploy voegt alleen de Engelse pagina's toe (`assets/languages.py`) en maakt de scripts en stijlen kleiner (`assets/pack.py`). Het eigen domein is een `CNAME`-record, `hello` → `errornoslash.github.io`, plus het `CNAME`-bestand in de repo.

## Twee talen {#two-languages}

De pagina's in de repo zijn Nederlands. In `assets/words.txt` staat elke tekst met de Engelse versie op de regel eronder, en daarmee schrijft de deploy de Engelse pagina's naar `/en/`. Een tekst zonder vertaling blijft Nederlands en geeft een waarschuwing in de workflow, dus een push mislukt er nooit door. [Contact](contact.md) en de site van [DS Network](ds-network.md) werken op dezelfde manier, maar daar zijn de pagina's in de repo Engels.

## Aanpassen

| Wat je wil veranderen | Waar |
| --------- | ---- |
| een project | de `.work-row` in `#projecten`, de pagina in `pages/projects/`, de rij in `pages/projects/index.html` |
| de intro op het eerste scherm | het blok `.hero-foot` in `#home` |
| het verhaal en wat ik kan | het blok `.about` in `#over` |
| een tekst | de pagina (Nederlands), en dezelfde regel met zijn vertaling in `assets/words.txt` |
| de titel van het tabblad | `tabCommands` bovenaan `scripts/home/tabTitle.js` |
| de astronaut | de constanten bovenaan `scripts/home/heroParticles.js` |
| de overgang tussen pagina's | `coverTime` en `uncoverTime` in `scripts/shared/pageFlip.js` |
| kleuren en lijnen | de CSS-variabelen bovenaan `styles/style.css` |

## Met dank aan

Iconen van [Phosphor Icons](https://phosphoricons.com). Lettertypes: [Archivo](https://github.com/Omnibus-Type/Archivo) en [Sometype Mono](https://github.com/googlefonts/sometype-mono), allebei SIL Open Font License 1.1. Veel effecten zijn versies in gewone JavaScript van componenten van Originkit; de volledige lijst staat in de README.
