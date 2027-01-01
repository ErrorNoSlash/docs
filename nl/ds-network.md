---
share: DS Network
description: "Hoe mijn kleine Minecraft-netwerk voor Java en Bedrock werkt."
---

# DS Network

Een klein **Minecraft-netwerk** voor mij en mijn vrienden, op mijn [homelab](homelab.md). Spelers op **Java en Bedrock** gebruiken hetzelfde adres, een **Velocity**-proxy stuurt ze naar de wereld die ze kiezen, en een **whitelist** houdt vreemden buiten: nieuwe spelers vragen toegang op [join.errornoslash.be](https://join.errornoslash.be), ik krijg een melding op mijn telefoon, en één tik laat ze binnen.

!!! info "Repo"
    [github.com/ErrorNoSlash/mc-site](https://github.com/ErrorNoSlash/mc-site) · site op GitHub Pages · API in Node · Velocity-plugin in Java

Nieuw hier? Het [spiekbriefje voor spelers](ds-players.md) legt de commando's en mods uit; voor het team is er een [spiekbriefje voor beheerders](ds-admins.md).

Java en Bedrock verbinden allebei met **`mc.errornoslash.be`**; de site op [join.errornoslash.be](https://join.errornoslash.be) toont de status van elke wereld en heeft het formulier om toegang te vragen.

| Editie | Poort |
| ------- | ---- |
| Java | `25565` (de standaard, die hoef je niet te typen) |
| Bedrock | `19132` |

## Hoe het werkt

```mermaid
flowchart LR
    java((Java)) --> velocity
    bedrock((Bedrock)) -- "Geyser" --> velocity
    velocity[Velocity-proxy<br>+ DS Whitelist] --> survival[survival]
    velocity --> anarchy[anarchy]
    velocity --> old[survival-old]
    velocity --> limbo[limbo]
    site[join.errornoslash.be] -- "aanvraag" --> api[Whitelist-API]
    api -- "melding met knoppen" --> ntfy[ntfy]
    api -- "whitelist.txt" --> velocity
```

1. Een speler vult het formulier op de site in: editie, naam en een berichtje over wie hij is.
2. De **API** controleert de naam (Java-namen bij Mojang), bewaart de aanvraag en stuurt ze naar **ntfy** met knoppen voor *ja* en *nee*.
3. Eén tik en de API schrijft de nieuwe whitelist. De plugin **DS Whitelist** op de proxy neemt ze binnen enkele seconden over.
4. Bij de volgende login mag de speler binnen, en de site toont dat het gelukt is.

## Structuur

```
mc-site/
├── site/              # join.errornoslash.be, op GitHub Pages
├── admin/             # de beheerpagina, die de API zelf toont
├── api/               # de whitelist-API (Node 26, zonder afhankelijkheden) + Dockerfile
├── velocity-plugin/   # de plugin DS Whitelist (Velocity 4, Java 25)
├── server/            # het compose-bestand van Minecraft, de fish-scripts en config/
├── assets/            # de teksten in twee talen, en de geanimeerde SVG's van de README
└── .github/           # workflows voor deploy, tests en plugin, Dependabot
```

## De servers

Alles draait als één Docker-stack op `thalamus`, vastgezet op exacte versies:

| Container | Image / software | Taak |
| --------- | ---------------- | --- |
| **Velocity** | `itzg/mc-proxy`, Velocity op Java 25 | de voordeur: elke speler verbindt hier |
| **MC-survival**, **MC-anarchy**, **MC-survival-old** | Fabric 26.3 | de werelden |
| **MC-limbo** | NanoLimbo, 256 MB | de kleine lobby waar elke speler eerst aankomt |
| **MC-luckperms-db** | MariaDB 13.1 | de ranks, gedeeld door elke wereld |
| **Whitelist-API** | Node 26 | aanvragen, de whitelist, de status en de beheerpagina |

### Plugins op de proxy

| Plugin | Waarom |
| ------ | --- |
| **Geyser** + **Floodgate** | Bedrock-spelers, zonder Java-account |
| **ViaVersion** + **ViaBackwards** | nieuwere en oudere versies op dezelfde werelden |
| **LuckPerms** | de ranks |
| **Velocitab** | één spelerslijst voor het hele netwerk, gesorteerd op rank |
| **SmartRejoin** | stuurt je van de lobby terug naar de wereld waar je was |
| **DS Whitelist** | mijn eigen plugin: de whitelist, zie verder |

### Mods op de werelden

| Mod | Waarom |
| --- | --- |
| **FabricProxy-Lite** | laat de werelden de proxy vertrouwen |
| **LuckPerms** | de ranks, per wereld |
| **Styled Chat** | badges van ranks in de chat |
| **Essential Commands** | `/home`, `/tpa`, `/spawn`, `/back`, `/warp`, `/rtp` |
| **ServerCore** | snelheid |
| **spark** | uitzoeken wat traag is |
| **Chunky** | de wereld op voorhand maken |
| **Vanish** + **InvView** | voor het team: onzichtbaar zijn, en in een inventory kijken |
| **BlueMap** | de kaart van survival, open ze met `/map` |
| **Simple Voice Chat** | praten met wie dichtbij is op survival, over een eigen UDP-poort (`24454`) |

## De site

[join.errornoslash.be](https://join.errornoslash.be) is gewone HTML, CSS en JavaScript op GitHub Pages, en ziet eruit als het titelscherm van het spel, met pixellettertypes (**Minecraft**, **Monocraft** en **Pixelify Sans**).

- :lucide-activity: **Live status** van de proxy en elke wereld: online, spelers, en wie erop zit. Een wereld die slaapt heeft drie z'tjes en wordt wakker als iemand binnenkomt, een wereld die ik zelf uitzette staat op **UIT** met een reden, en een gearchiveerde wereld staat bij het archief.
- :lucide-library: **De werelden staan in een boekenkast**, elk een boek: wijs er een aan en de kaft draait open met wie er speelt, klik erop voor de rest.
- :lucide-box: **Een herfstweide uit blokken** draait achter de pagina, voorbij een zon die op haar plaats blijft, live getekend met WebGL, met splash-teksten zoals op het titelscherm. Een traag toestel krijgt een minder scherp beeld, en een stilstaand als dat niet genoeg is. De grond bedekt de pagina tot de weide er staat, en op weg naar de kaart en de admin. De bladeren zijn vol zoals in [Better Leaves](https://modrinth.com/resourcepack/better-leaves), en de schors van bomen dichtbij heeft echte richels.
- :lucide-languages: **Nederlands en Engels**: de site opent in het Nederlands, een knop in het menu gaat naar het Engels. De teksten staan in `assets/words.txt`, zie [Twee talen](personal-website.md#two-languages).
- :lucide-pencil-line: **Het aanvraagformulier**, en een plek om te zien of je aanvraag gelukt is.
- :lucide-app-window: **Popups groeien uit de knop** waarop je drukt, en krimpen er weer in.
- :lucide-smartphone: Werkt op elk scherm, van telefoons tot 4K.

## De plugin DS Whitelist

De whitelist zit **op de proxy**, niet op elke wereld, dus één lijst geldt voor het hele netwerk.

- Leest `whitelist.txt` die de API schrijft, en leest het opnieuw binnen enkele seconden na elke wijziging.
- Weigert wie er niet op staat zolang de whitelist **aan** staat, en zet spelers die eraf gehaald zijn uit het spel.
- Noteert elke login in `seen.tsv`, zodat de beheerpagina iedereen kan tonen die hier al speelt.
- Java-spelers op **UUID**, Bedrock-spelers op hun Floodgate-naam.
- Zet in het bericht van de serverlijst welke Java-versies ViaVersion nu aanneemt, dus dat klopt altijd.
- Gebouwd in GitHub Actions met een **ondertekend bewijs van herkomst**, zodat je een jar kan controleren voor hij op de server komt:

    ```fish
    gh attestation verify ds-whitelist-VERSION.jar -R ErrorNoSlash/mc-site
    ```

## De beheerpagina

Op `mc-api.errornoslash.be/admin/`, maar alleen vanuit het thuisnetwerk of via Tailscale; elders is het een 404.

- Aanvragen goedkeuren of weigeren, spelers toevoegen of weghalen, iemand voorgoed **blokkeren** (met een reden die privé blijft).
- De whitelist **aan** en **uit** zetten, en het bericht aanpassen dat geweigerde spelers zien.
- :lucide-lock: Inloggen vraagt de beheerderstoken **en** een code van 6 cijfers uit een authenticator-app. De token wordt geruild voor een sessiecookie, elke login geeft een melding in ntfy, en te veel foute pogingen sluiten het adres buiten.

## Ranks

Vijf ranks, dezelfde op elke wereld: **Owner**, **Admin**, **Mod**, **Regular** (20 uur gespeeld) en **Member**. LuckPerms bewaart ze in één database, dus een rank die je ergens krijgt, telt overal. Je ziet ze in de spelerslijst, boven hoofden en in de chat.

```fish
fish ~/Docker/stacks/minecraft/mc-site/server/ranks.fish            # maakt de ranks, één keer
fish ~/Docker/stacks/minecraft/mc-site/server/ranks.fish NAAM admin # geeft een rank (nadat NAAM één keer binnen was)
```

## Zelf draaien

De stack start met **`mc-up`**, dat de geheimen met sops ontsleutelt voor dat ene commando (zie [Homelab → Geheimen](homelab.md#secrets)). De rest is een handvol fish-scripts in `server/`:

| Commando | Doet |
| ------- | ---- |
| `mc-up` | start de stack of werkt hem bij |
| `mc-logs` | de laatste regels van elke server; `mc-logs survival` volgt er één, `-f` volgt alles, `-g woord` filtert |
| `mc-backup` | maakt een back-up van de werelden en de whitelist; `--list`, `--keep N`, `--restore NAAM` |
| `mc-backup --archive NAAM` | pakt een wereld voorgoed in en stopt haar server; `--unarchive NAAM` haalt ze terug |
| `mc-off NAAM reden` | zet een wereld een tijdje uit; de site toont **UIT** met de reden |
| `mc-on NAAM` | zet ze weer aan (daarna `mc-up`) |

Bijwerken na een wijziging in de repo:

```fish
cd ~/Docker/stacks/minecraft/mc-site
git pull
mc-up
```

## Beveiliging

| Stuk | Hoe |
| ----- | --- |
| **API-container** | geen rechten, bestandssysteem alleen-lezen, geen Linux-capabilities, hoogstens ¼ kern en 256 MB |
| **API-netwerk** | een eigen Docker-netwerk, dat alleen bij de proxy, ntfy en de spelservers kan |
| **Plugin** | vertrouwt `whitelist.txt` niet: een limiet op de grootte, en elke regel wordt gecontroleerd |
| **Aanvragen** | 3 per uur per adres, en een verborgen veld voor bots |
| **ntfy-knoppen** | ondertekende links die één keer werken en na 7 dagen vervallen |
| **Site** | alleen HTTPS en een strenge Content-Security-Policy |
| **Workflows** | elke action vast op een commit-SHA; Dependabot opent een pull request voor elke update |
