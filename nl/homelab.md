---
share: Homelab
description: "Hoe mijn thuisserver draait op NixOS en Docker, met elk stuk ervan in git."
---

# Homelab

Mijn thuisserver, **`thalamus`**. Hij draait **NixOS** voor de machine zelf en **Docker** voor de apps erop, en elk stuk ervan zit in git: staat het niet in een repo, dan staat het niet op de server. Geheimen zijn versleuteld met **[sops](https://github.com/getsops/sops)** en komen nooit leesbaar op de schijf, niets is bereikbaar vanaf het internet behalve door één reverse proxy, en beheerpagina's bestaan alleen thuis of via **Tailscale**.

Hoe het zover kwam, staat op de blog: [Binnenin mijn vernieuwde homelab](https://blog.errornoslash.be/nl/blog/redesign-homelab-v1/).

!!! info "Repo"
    NixOS-config op [GitLab](https://gitlab.com/nixos-projects/nix-homelab) · Docker-stacks in een aparte repo · NixOS + Docker · 1 server

## Twee repo's, één waarheid

| Repo | Staat in | Beschrijft |
| ---- | -------- | --------- |
| **NixOS-config** | `~/nixos-config` | de machine: gebruikers, pakketten, de firewall, SSH, Tailscale, Docker zelf, en de versleutelde `secrets.yaml` |
| **Docker-stacks** | `~/Docker` | de apps: één map per service met een eigen compose-bestand, plus de configbestanden die de services lezen |

De machine veranderen is een bestand aanpassen en opnieuw bouwen; elke wijziging is een commit die je kan terugdraaien. De verdeling is simpel: **NixOS zorgt voor de machine, Docker voor de apps.** Gaat de server stuk, dan brengen een verse NixOS-installatie en beide repo's alles terug.

De NixOS-config heeft dezelfde indeling als [SlashyOS](slashyos.md): onderdelen gegroepeerd per onderwerp onder `modules/features/`, bijvoorbeeld:

```
nixos-config/
├── secrets.yaml                  # versleuteld met sops: tokens, wachtwoorden, API-sleutels
└── modules/
    └── features/
        └── system/
            ├── networking.nix    # firewall: wat open staat, en voor welk netwerk
            ├── quiet.nix         # 's nachts een trage, koele processor, het zware werk 's middags
            ├── security.nix      # SSH en andere beveiliging
            ├── services.nix      # Tailscale en andere systeemservices
            └── ...
```

## Geheimen {#secrets}

Alle wachtwoorden en tokens zitten in **één versleuteld bestand**, `secrets.yaml`, in de NixOS-repo. Het is versleuteld, dus de repo kan overal naartoe zonder iets te lekken.

- **Een stack starten** zet de geheimen rechtstreeks in de omgeving van dat ene commando met `sops exec-env`. Ze worden nooit leesbaar naar de schijf geschreven. De Minecraft-stack start bijvoorbeeld met een alias:

    ```fish
    # mc-up: ontsleutel de geheimen voor dit ene commando en (her)start de stack
    env -C ~/Docker/stacks/minecraft sops exec-env ~/nixos-config/secrets.yaml 'docker compose up -d'
    ```

- **Een nieuw geheim** wordt in één keer gemaakt en opgeslagen, zonder dat het ooit op het scherm komt:

    ```fish
    sops set ~/nixos-config/secrets.yaml '["NEW_TOKEN"]' "\"$(head -c 32 /dev/urandom | sha256sum | cut -d' ' -f1)\""
    ```

- Config die apps in hun eigen map bewaren (een API-sleutel die je in een webpagina typt, bijvoorbeeld) blijft uit git met een `.gitignore` in de map van die stack.

## De voordeur

```mermaid
flowchart LR
    internet((Internet)) --> opn[OPNsense-firewall]
    opn -- "80 / 443" --> npm[Nginx Proxy Manager]
    opn -- "spelpoorten" --> mc[Minecraft-proxy]
    home((Thuisnetwerk)) --> npm
    ts((Tailscale)) --> npm
    npm -- "netwerk Internal" --> apps[Apps]
    npm -. "alleen thuis & vpn" .-> admin[Beheerpagina's]
```

| Stuk | Taak |
| ----- | --- |
| **OPNsense** | de firewall voor alles; maar een handvol poorten wordt doorgestuurd naar de server |
| **Nginx Proxy Manager** | de enige weg naar binnen voor websites: elke app krijgt een subdomein met een certificaat van Let's Encrypt |
| **Tailscale** | de weg van buiten naar het thuisnetwerk: de server deelt `10.0.0.0/24` met mijn andere Tailscale-toestellen (een subnet route), en de firewall vertrouwt de interface `tailscale0` volledig |
| **SSH** | alleen vanuit het thuisnetwerk; van buiten via Tailscale |

### Wie waarbij kan

Er zijn drie niveaus:

| Niveau | Hoe | Voorbeelden |
| ----- | --- | -------- |
| :lucide-globe: **Publiek** | een gewoon DNS-record en een proxy host | de apps die vrienden en familie gebruiken, de API van de Minecraft-site |
| :lucide-house: **Thuis & Tailscale** | de proxy host heeft de toegangslijst **home & vpn**: die laat `10.0.0.0/24` (thuis), `100.64.0.0/10` en `fd7a:115c:a1e0::/48` (Tailscale IPv4 en IPv6) toe en blokkeert al de rest | beheerpagina's, zoals die van Minecraft |
| :lucide-lock: **Thuis & Tailscale + login** | de toegangslijst **en** een [Authentik](https://goauthentik.io)-login ervoor (forward auth) | Achew |

Voor de privé-apps wijst het DNS-record naar het **thuisadres** van de server in plaats van het publieke. Vanaf het internet leidt de naam nergens heen, thuis gaat ze rechtstreeks naar de server, en via Tailscale werkt ze door de subnet route. De toegangslijst is het tweede slot, voor als iemand de proxy toch met die naam bereikt.

## Services

Elke app zit op één gedeeld Docker-netwerk, `Internal`, samen met de proxy. Databases krijgen een eigen klein netwerk dat alleen hun app ziet (`docker_immich-db`, `docker_nextcloud-db`, …), dus de proxy komt nooit rechtstreeks bij een database. Twee adressen liggen vast: dat van de proxy, omdat apps precies dat ene vertrouwen, en dat van Authentik, omdat de proxy het maar één keer opzoekt.

| Service | Waarvoor |
| ------- | -------- |
| **Nginx Proxy Manager** | reverse proxy en certificaten |
| **Authentik** | één login voor apps die dat kunnen, en de login voor apps die het niet kunnen; de loginpagina, het dashboard en de beheerpagina's zien eruit als mijn [portfolio](personal-website.md), met eigen CSS en een klein script voor de planeet (`custom.css` en `Templates/base/noscript.html` in zijn map) |
| **Anubis** | een rekenproef die scrapers buiten houdt |
| **Glance** | de startpagina: services met hun status, serverstatistieken, nieuws |
| **Beszel** | processor, geheugen, schijf en containers door de tijd |
| **Diun** | zegt me wanneer er een nieuwere image is |
| **ntfy** | mijn eigen meldingen op mijn telefoon |
| **Umami** | bezoekersstatistieken voor mijn sites, met respect voor privacy |
| **Immich** | foto's |
| **Nextcloud** | bestanden en agenda's |
| **FileBrowser** | snel kijken in de bestanden van de server |
| **Navidrome** | muziek |
| **Audiobookshelf** | luisterboeken |
| **Achew** | vindt en verbetert hoofdstukken van luisterboeken, en bewaart ze terug in Audiobookshelf |
| **Kavita** | strips en boeken |
| **FreshRSS** | RSS-lezer |
| **SearXNG** | privé zoeken |
| **KitchenOwl** | recepten en boodschappenlijstjes |
| **Home Assistant** | het huis |
| **Matrix + Element** | chat, met Synapse Admin om het te beheren |
| **DS Network** | het Minecraft-netwerk, met een eigen pagina: [DS Network](ds-network.md) |

## Weten wanneer er iets stukgaat

- **ntfy** stuurt meldingen naar mijn telefoon, bijvoorbeeld als iemand toegang vraagt tot de Minecraft-server (met knoppen voor ja en nee) of inlogt op de beheerpagina.
- **Glance** controleert elke service en toont een vinkje of een waarschuwing. Privé-services worden over het netwerk `Internal` gecontroleerd (`check-url: http://Achew:8000`), niet door de proxy, zodat de toegangslijst en logins de controle niet in de weg zitten.
- **Beszel** bewaart de geschiedenis van processor, geheugen en schijf, zodat je een trage dag kan terugzoeken.
- **Healthchecks** verwacht regelmatig een ping van geplande taken, en klaagt als er een niet aankomt.

## Updates

- Elke image en elke mod staat **vast op een exacte versie**, dus een herstart haalt nooit per verrassing iets nieuws binnen.
- **Diun** merkt nieuwe images op, en in de repo's die het hebben opent **Dependabot** een pull request per update. Ik lees de release notes, merge, en haal het binnen op de server:

    ```fish
    cd ~/Docker
    git pull
    cd stacks/<name>
    docker compose pull
    docker compose up -d
    ```

## Een service toevoegen

De stappen, zoals [Achew](https://github.com/SirGibblets/achew) erbij kwam:

1. **Een map voor de stack** in de Docker-repo, met een compose-bestand dat op `Internal` zit en **geen poort** openzet; alleen de proxy praat ermee:

    ```yaml
    services:
      achew:
        image: sirgibblets/achew:latest
        container_name: Achew
        networks:
          - Internal
        volumes:
          - ./config:/achew/app/config               # de instellingen (blijven uit git)
          - ./cache:/root/.cache/huggingface/hub     # gedownloade modellen
        mem_limit: 4g
        restart: unless-stopped

    networks:
      Internal:
        external: true
    ```

2. **DNS** in Cloudflare, *DNS only*: het publieke adres voor een publieke app, het thuisadres voor een privé-app.
3. **Een proxy host** in Nginx Proxy Manager: `achew.errornoslash.be` → `Achew:8000`, WebSockets aan, de toegangslijst **home & vpn** voor een privé-app, en een certificaat.
4. **Authentik**, als de app een login nodig heeft en er zelf geen heeft: een applicatie met een proxy provider in de modus *Forward auth (single application)*, gekoppeld aan mijn gebruiker, toegevoegd aan de embedded outpost, en het forward-auth-stuk in de proxy host.
5. **Een tegel in Glance**, met een `check-url` naar de container over `Internal`.
6. **Commit** de stack, `glance.yml` en de config van de proxy host.

## Wat nu

- [ ] **Back-ups buiten het huis.** Er zijn back-ups, maar ze staan nog op dezelfde machine.
- [ ] **GeoIP-blokkering** op de firewall.
- [ ] Meer pagina's over de aparte stacks.
