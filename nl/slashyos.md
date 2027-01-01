---
share: SlashyOS
description: "Mijn NixOS-configuratie voor een desktop en een laptop, uit één flake."
---

# SlashyOS

Mijn eigen NixOS-configuratie voor **meerdere machines**: een AMD-desktop en een Framework-laptop. Ze is gebouwd met [`flake-parts`](https://flake.parts/) en [`import-tree`](https://github.com/vic/import-tree), dus elk `.nix`-bestand onder `modules/` wordt vanzelf geladen. Niets om zelf te koppelen: zet er een bestand bij en het hoort bij de flake.

Beide machines draaien **[niri](https://github.com/YaLTeR/niri)** (een Wayland-compositor met scrollende tegels) met de shell **[Noctalia](https://github.com/noctalia-dev/noctalia-shell)**. niri, Noctalia, kitty, btop, git en fastfetch zijn declaratief ingepakt met [`nix-wrapper-modules`](https://github.com/BirdeeHub/nix-wrapper-modules) in plaats van met losse dotfiles. **[Stylix](https://github.com/nix-community/stylix)** kleurt alles naar één achtergrond per machine, van het opstartscherm en de login tot de shell en elke app.

Gedeelde configuratie staat er maar **één keer**: een basisbundel `slashyos` haalt alles binnen wat de machines gemeen hebben (voor het systeem *en* voor home-manager), en elke host voegt alleen zijn hardware, bootloader en een handvol eigen waarden toe. Een app op beide machines zetten is één regel.

!!! info "Repo"
    De broncode staat op [GitLab](https://gitlab.com/nixos-projects/slashyos) · achtergronden op [nixos-projects/wallpapers](https://gitlab.com/nixos-projects/wallpapers) · NixOS 26.05 · 2 hosts

## Structuur van de flake

```
SlashyOS/
├── flake.nix                     # inputs + startpunt van flake-parts
├── .gitlab-ci.yml                # CI: `nix flake check` + opmaak bij elke push
├── modules/
│   ├── parts.nix                 # systemen, optie `flake.variables`, formatter voor nix fmt
│   ├── checks.nix                # controles van de flake: deadnix, statix
│   ├── devshells/
│   │   └── devshells.nix         # `devShells`-outputs (python, frontendServer, docs, zola, cisco)
│   ├── features/                 # herbruikbare modules, per onderwerp
│   │   ├── appearance/           # stylix, ly, plymouth
│   │   ├── desktop/              # niri, noctalia (+ noctalia.json)
│   │   └── system/               # basisbundel, vars, common, common-home, common-hardware,
│   │                             # lockdown, shell, starship, ssh, nvf, yazi, ntfy, virtualisation
│   ├── wrappedPrograms/          # kitty, btop, git, fastfetch
│   └── hosts/
│       ├── pallidus/             # AMD-desktop
│       │   ├── default.nix       # definitie met nixosSystem
│       │   ├── pallidus.nix      # config van de host: imports + `slashyos.vars` + bootloader
│       │   ├── hardware.nix      # gegenereerde hardwarescan
│       │   ├── desktop-hardware.nix  # hardware van de desktop (LACT, NTFS)
│       │   ├── lanzaboote.nix    # Secure Boot
│       │   ├── sunshine.nix      # games streamen (beschikbaar, staat uit)
│       │   ├── home.nix          # home-manager-extra's van deze host
│       │   └── variables.nix     # de waarden van deze host
│       └── theseus/              # Framework-laptop met AMD
│           ├── default.nix
│           ├── theseus.nix
│           ├── hardware.nix
│           ├── laptop-hardware.nix   # hardware van de laptop (ventilatoren, vingerafdruk, stroom)
│           ├── grub.nix          # GRUB-thema
│           ├── home.nix
│           └── variables.nix
└── config/
    ├── ssh/                      # publieke sleutels per host
    ├── banner.svg                # banner van de README
    └── pfp.png                   # profielfoto (Noctalia)
```

Alles onder `modules/` wordt vanzelf geladen, in welke submap het ook staat; de mappen zijn er alleen voor mensen. Een module doet pas iets op een host als de config van die host haar met naam importeert.

## Lagen van modules

Dubbel werk verdwijnt in lagen:

| Laag               | Module                                     | Bevat |
| ------------------- | ------------------------------------------ | -------- |
| **Basisbundel**     | `slashyos` (`features/system/default.nix`) | Importeert alles wat elke machine krijgt: `vars`, `commonHardware`, `common`, `commonHome`, kitty, btop, git, ssh, niri, ly, stylix, lockdown, shell, starship, fastfetch, plymouth, ntfy, nvf, yazi, virtualisation |
| **Gedeelde hardware** | `commonHardware`                           | Beide machines zijn AMD: firmware, microcode, amdgpu in initrd, `amd_pstate`, nieuwste kernel, graphics (+32-bit), Bluetooth, Wooting, zram, fstrim, fwupd |
| **Gedeeld systeem**   | `common`                                   | NixOS-config die beide hosts delen: nix-instellingen, taal, toetsenbord, pipewire, portals, Steam, Thunar, LocalSend, Tailscale, printen, gebruikers |
| **Gedeelde home**     | `commonHome`                               | Home-manager-config die beide hosts delen: gebruikersmappen, pakketten, Flatpaks, Zen Browser, VSCodium, Obsidian |

Een hostbestand leest dan als *"het besturingssysteem, plus deze hardware, plus deze bootloader"*, en geeft zijn waarden met één regel door aan de gedeelde modules:

```nix
# modules/hosts/theseus/theseus.nix
imports = [
  self.nixosModules.slashyos
  self.nixosModules.theseusHome
  self.nixosModules.theseusHardware
  self.nixosModules.laptopHardware
  self.nixosModules.grub
];

slashyos.vars = self.variables.theseus;
```

**Waar hoort een wijziging?**

- App of instelling voor **beide machines** → `common.nix` (systeem) of `common-home.nix` (gebruiker); hardware voor beide → `common-hardware.nix`
- App voor **één machine** → `home.nix` van die host
- Nieuw onderdeel voor beide → nieuw bestand onder `features/`, met één regel in de bundel `slashyos`
- Nieuwe machine → kopieer de map van de host die er het meest op lijkt, zie [Gebruik](#usage)

## Tekens

| Teken | Betekenis                                         |
| --- | ----------------------------------------------- |
| :lucide-circle-check:  | Staat aan                                |
| :lucide-wrench: | Declaratief ingepakt met `nix-wrapper-modules` |
| :lucide-lock:  | Gaat over beveiliging (Secure Boot enz.)            |
| :lucide-monitor: | Alleen desktop (`pallidus`)                       |
| :lucide-laptop:  | Alleen laptop (`theseus`)                         |

## Hosts

| Host       | Platform       | Machine                   | Bootloader                     | Toetsenbord | Notities |
| ---------- | -------------- | ------------------------- | ------------------------------ | -------- | ----- |
| `pallidus` | `x86_64-linux` | :lucide-monitor: AMD-desktop           | `systemd-boot` + :lucide-lock: Lanzaboote | `gb,fr`  | Ook Windows 11, LACT om de videokaart af te stellen |
| `theseus`  | `x86_64-linux` | :lucide-laptop: Framework AMD (AI 300) | GRUB                           | `us,fr`  | Afgesteld met `nixos-hardware`, vingerafdruklezer, ventilatorregeling, power-profiles-daemon |

Elke host is een apart onderdeel van `flake.nixosConfigurations`. Je bouwt degene die bij de machine hoort, zie [Gebruik](#usage).

## Waarden per host

Waarden die per machine verschillen (gebruikersnaam, hostnaam, SSH-sleutel, toetsenbord, achtergrond) staan in de `variables.nix` van elke host, onder `flake.variables.<host>`:

```nix
# modules/hosts/theseus/variables.nix
flake.variables.theseus = {
  username = "dias";
  hostname = "theseus";
  sshKey = "framework";
  kbLayout = "us,fr";
  wallpaper = "${inputs.wallpapers}/japan.jpg";
};
```

De output `flake.variables` is als optie aangegeven in `parts.nix`; daardoor kan elke host zijn eigen waarden toevoegen zonder botsingen. Elke host geeft ze dan door aan de NixOS-config met de getypeerde optie `slashyos.vars` uit `vars.nix`:

```nix
# modules/hosts/theseus/theseus.nix
slashyos.vars = self.variables.theseus;
```

Gedeelde modules lezen ze uit `config`, en `vars.nix` zet er ook `networking.hostName` mee:

```nix
image = config.slashyos.vars.wallpaper;
```

Zo kleurt één `stylix.nix` beide hosts, elk met een eigen achtergrond. Omdat de optie getypeerd is, geeft een vergeten of fout gespelde naam een duidelijke fout bij het bouwen. Wil je een waarde toevoegen, zet ze dan in `vars.nix` en in de `variables.nix` van elke host.

## Desktopomgeving

### niri

- :lucide-circle-check: :lucide-wrench: Wayland-compositor met scrollende tegels, declaratief ingepakt (`programs.niri` + `wrapper-modules`). De basisconfig is een pakket van de flake; elke host legt er zijn Stylix-kleuren, cursor en toetsenbord overheen.
- Ronde vensterhoeken (12px), vage achtergrond, tussenruimtes van 8px, een rand in Stylix-kleuren om het actieve venster.
- Cursor `phinger-cursors-dark`, grootte 32. Geen muisversnelling.
- De toetsenbordindeling is per host, ++alt+shift++ wisselt. De toetsen voor werkruimtes werken op QWERTY en AZERTY.
- Electron-apps draaien rechtstreeks op Wayland (`NIXOS_OZONE_WL`); X11-apps gaan door `xwayland-satellite`.
- :lucide-laptop: De laptop dichtklappen vergrendelt het scherm.

**Sneltoetsen** *(dezelfde op elke host; `Mod` = ++super++)*

| Toets | Actie |
| ---- | ------ |
| ++super+shift+enter++ | Noctalia-launcher aan of uit |
| ++super+shift+i++ / ++super+shift+w++ / ++super+shift+q++ | Noctalia-instellingen / achtergrond kiezen / sessiemenu |
| ++super+enter++ | Open `kitty` |
| ++super+w++ | Open Zen Browser |
| ++super+d++ | Open `vesktop` (Discord) |
| ++super+t++ | Open `thunar` |
| ++super+shift+b++ | Open `emote` (emoji kiezen) |
| ++super+1++ … ++super+0++ / ++super+shift+1++ … ++super+shift+0++ | Ga naar een werkruimte / verplaats de kolom erheen |
| ++super+h++ ++super+j++ ++super+k++ ++super+l++ of pijltjes | Verplaats de focus |
| ++super+shift+h++ ++super+shift+j++ ++super+shift+k++ ++super+shift+l++ | Verplaats het venster of de kolom |
| ++super+ctrl+h++ ++super+ctrl+j++ ++super+ctrl+k++ ++super+ctrl+l++ | Verander de breedte van de kolom / hoogte van het venster |
| ++super+shift+s++ | Schermafdruk van een stuk (++space++ bewaart + kopieert, ++ctrl+c++ kopieert) |
| ++super+ctrl+s++ | Schermafdruk van het hele scherm → klembord |
| ++super+q++ | Sluit het venster |
| ++super+f++ / ++super+shift+f++ | Volledig scherm / zwevend aan of uit |
| ++super+g++ / ++super+c++ / ++super+r++ | Kolom maximaliseren / centreren / volgende vaste breedte |
| ++super+tab++ | Overzicht aan of uit |
| ++super+alt+l++ | [Lockdown](#boot-security) aan of uit |
| ++super+shift+escape++ | Toon de sneltoetsen |
| ++super+shift+e++ | Sluit niri af |

Toetsen voor media, volume en helderheid werken overal, ook op het vergrendelscherm.

### Noctalia

- :lucide-circle-check: :lucide-wrench: Shell, balk, launcher, meldingen en vergrendelscherm voor niri, ingepakt als pakket en bediend met sneltoetsen van niri.
- De instellingen komen uit `noctalia.json` (een export uit het instellingenvenster van Noctalia), met een paar vaste waarden in `noctalia.nix` zodat een nieuwe export ze niet ongedaan maakt: kleuren van Stylix in plaats van de achtergrond, de avatar uit `config/pfp.png`, en de achtergrondkiezer op de input `wallpapers`.
- De kleuren komen van Stylix via een kleurenschema "Stylix" dat `stylix.nix` schrijft: `base00` voor de achtergrond, een mengeling met 25% van `base00` en `base01` voor kaders en kaarten, `base0D` als accent. Ze worden opnieuw gezet bij elke rebuild en elke keer dat je opstart.
- Niets gedaan? Scherm uit na 10 minuten, vergrendeld na 11, slaapstand na 30; vergrendelt ook bij slaapstand.

### Kleuren (Stylix)

- :lucide-circle-check: **[Stylix](https://github.com/nix-community/stylix)** maakt het kleurenpalet uit de achtergrond van elke host (`polarity = "dark"`) en kleurt er het hele systeem mee.
- Geldt voor GTK- en Qt-apps, Zen Browser, het opstartscherm van Plymouth, de TTY-console en het loginscherm Ly. De ingepakte kitty, btop en niri lezen hun kleuren ook uit Stylix, en Noctalia krijgt een vertaalde versie van het palet.
- `JetBrainsMono Nerd Font` als monospace, iconen Papirus-Dark, cursor `phinger-cursors-dark`, terminal en apps voor 80% dekkend.
- Bekijk het palet met `xdg-open /etc/stylix/palette.html` (of `cat /etc/stylix/palette.json`).

## Opstarten en beveiliging {#boot-security}

**Gedeeld**

- :lucide-circle-check: **Plymouth**: opstartscherm in Stylix-kleuren, zonder tekst: stille kernelparameters en verborgen initrd-logs.
- :lucide-circle-check: **Ly**: login in de terminal met de animatie `colormix` in Stylix-kleuren en een grote klok. Inloggen opent GNOME Keyring; inloggen met je vingerafdruk staat uit, zodat de keyring altijd je wachtwoord krijgt.
- :lucide-circle-check: :lucide-lock: **SSH**: GNOME Keyring is de SSH-agent, dus sleutels gaan open bij het inloggen. Hosts die niet publiek mogen zijn, staan op elke machine in `~/.ssh/config.d/`, buiten de repo.
- :lucide-circle-check: :lucide-lock: **Lockdown**: `lockdown` (of ++super+alt+l++) voor als je even weggaat op een plek die je niet vertrouwt. Zolang het aan staat, vergrendelt het het scherm meteen en na 1 minuut zonder gebruik, blokkeert het nieuwe USB-toestellen ([USBGuard](https://usbguard.github.io/); ingebouwde toestellen blijven werken), zet het wifi en Bluetooth uit, dempt het de microfoon, wist het het klembord en vergeet het het bewaarde `sudo`-wachtwoord. Uitzetten zet wifi, Bluetooth en de microfoon terug zoals ze waren, en meldt elk USB-toestel dat geblokkeerd werd (steek het opnieuw in om het te gebruiken).

    | Commando               | Doet |
    | --------------------- | ---- |
    | `lockdown`            | Aan of uit |
    | `lockdown on` / `off` | Zet aan / uit |
    | `lockdown status`     | `on`, `off`, of `off (restore pending)` na een herstart tijdens lockdown; `lockdown off` (of ++super+alt+l++) zet alles dan terug |

**pallidus** :lucide-monitor:

- :lucide-circle-check: :lucide-lock: **[Lanzaboote](https://github.com/nix-community/lanzaboote)**: Secure Boot met een ondertekende kernel en bootloader; `sbctl` zit erbij voor de sleutels (die staan op de machine, niet in de repo).
- `systemd-boot`, bewaart 5 generaties, EFI-variabelen schrijfbaar, een keuze voor Windows 11 bij het opstarten.

**theseus** :lucide-laptop:

- :lucide-circle-check: **GRUB** (EFI, `device = nodev`) met het thema `grub-of-tsushima`; het GRUB-deel van Stylix staat uit zodat het thema werkt.
- :lucide-circle-check: :lucide-lock: **Vingerafdruklezer** (`fprintd`) voor `sudo` en andere PAM-vragen.

## Shell & CLI

- **fish**: de standaardshell, met fastfetch als begroeting.
- **starship**: prompt van twee regels in de stijl van [nix-prompt](https://github.com/nix-tricks/nix-prompt), in Stylix-kleuren: een badge met de naam van de repo in git (`user@host` via SSH of als root, anders de hostnaam; het icoon knippert na een mislukt commando), het pad, en een git-badge met branch, toestand en tekens zoals `__git_ps1` (`*` gewijzigd, `+` staged, `%` untracked, plus commits voor of achter).
- **[nh](https://github.com/nix-community/nh)**: een mooiere `nixos-rebuild`, ingesteld op de repo, met elke week een opkuis (zie [Onderhoud](#maintenance)).
- **direnv + nix-direnv**: [dev shells](#dev-shells) per project die vanzelf starten bij `cd`.
- **zoxide**: vervangt `cd` door een slimmere versie die mappen onthoudt. **fzf**: sneltoetsen en aanvullen met fuzzy zoeken.
- **[comma](https://github.com/nix-community/comma)**: `, iets` draait een programma uit nixpkgs zonder het te installeren.
- :lucide-wrench: **fastfetch**: eigen systeeminfo met een ASCII-planeet met ring als logo, `SlashyOS 1.0` als besturingssysteem, en de leeftijd van de installatie in dagen.
- :lucide-wrench: **git**: ingepakt met naam, e-mail en standaardwaarden.
- **nvf**: declaratief ingestelde Neovim (LSP, Telescope, Treesitter; Nix en Python). **yazi**: bestandsbeheer in de terminal. **micro**: de standaard-`$EDITOR`.
- **ntfy**: een service van de gebruiker luistert naar het topic `priority-ntfy` op de [ntfy](https://ntfy.sh)-server en toont berichten als melding op de desktop, met een geluid. De config maakt Nix; de toegangstoken komt nooit in de repo: [secretspec](https://secretspec.dev) leest hem uit de GNOME-keyring en geeft hem door als `$NTFY_TOKEN`.

**Aliassen**

| Alias     | Wordt |
| --------- | ---------- |
| `fr`      | `nh os switch` |
| `fu`      | `nix flake update` (op deze flake) |
| `gc`      | `sudo nh clean all --keep 2 --no-gcroots` |
| `lint`    | `deadnix` + `statix check` op de repo |
| `lintfix` | `deadnix -e` + `statix fix`, daarna een `git diff --stat` |

**Opmaak**: de flake gebruikt `nixfmt-tree`; `nix fmt` in de hoofdmap van de repo maakt alles netjes op.

## Dev shells

Ze staan in `modules/devshells/devshells.nix` als outputs van de flake, vast op dezelfde `nixpkgs` als het systeem:

| Shell            | Bevat |
| ---------------- | -------- |
| `python`         | Python 3 met numpy, pandas, matplotlib, pillow, jupyter, pytest, dbus-python (iets nodig dat alleen op PyPI staat? `python -m venv .venv` in het project) |
| `frontendServer` | Node.js 24, toont de versies van Node en npm bij het openen (dev-servers voor frontend, React) |
| `docs`           | `uv` + Python 3 voor [Zensical](https://zensical.org) (`uvx zensical serve`) |
| `zola`           | [Zola](https://www.getzola.org), generator voor statische sites |
| `cisco`          | Netwerktools: PuTTY, minicom, `bind`, `tcpdump`, `nmap` (Wireshark staat voor het hele systeem op `theseus`) |

```fish
# één keer
nix develop ~/SlashyOS#python

# per project: start vanzelf bij cd, en maakt een GC-root
echo "use flake ~/SlashyOS#python" > .envrc && direnv allow
```

## Onderhoud {#maintenance}

Opkuisen gaat vanzelf, **zonder ooit een dev shell weg te gooien**:

- `nh clean` draait **elke week**: bewaart de laatste 5 generaties en alles van de laatste 3 dagen, en draait met `--no-gcroots` zodat de dev shells van direnv nooit verdwijnen.
- `gc` kuist met de hand op, tot de laatste 2 generaties.
- `nix.settings` zet `keep-outputs` + `keep-derivations`, dus wat nodig is om die shells te bouwen blijft staan. Na een opkuis wordt er niets opnieuw gedownload.
- `auto-optimise-store` maakt hardlinks van dubbele bestanden in de store, dat spaart schijfruimte.
- `lint` / `lintfix` vinden en verwijderen dode code ([deadnix](https://github.com/astro/deadnix)) en slechte gewoontes ([statix](https://github.com/oppiliappan/statix)).

**Controles & CI**

- `nix flake check` bekijkt beide hosts (er wordt niets gebouwd) en draait de controles van deadnix en statix uit `checks.nix`. Doe dat voor je pusht, dan vind je ook fouten voor de machine waar je niet op zit.
- `.gitlab-ci.yml` doet dezelfde `nix flake check`, plus een controle van de opmaak (`nix fmt` mag niets veranderen), bij elke push met Nix-code.

## Apps

Gedeelde apps staan in `commonHome` en `common`; extra's van één host in de `home.nix` van die host.

| App | Waarvoor |
| --- | ------- |
| [Zen Browser](https://zen-browser.app/) | Browser (op Firefox gebouwd, declaratief profiel: containers, zoeken met SearXNG, extensies, bladwijzers, alles wissen bij sluiten) |
| [Brave](https://brave.com/) | Tweede browser |
| [Thunar](https://docs.xfce.org/xfce/thunar/start) | Bestandsbeheer (met plugins voor archieven en usb-sticks) |
| [VSCodium](https://vscodium.com/) | Code-editor (een vaste set extensies en formatters) |
| [Obsidian](https://obsidian.md/) | Notities (vault in `~/Documents/Obsidian`) |
| [Vesktop](https://github.com/Vencord/Vesktop) | Discord |
| [Element](https://element.io/) | Matrix |
| [Thunderbird](https://www.thunderbird.net/) | E-mail |
| [Proton Pass](https://proton.me/pass) · [Mail](https://proton.me/mail) · [VPN](https://protonvpn.com/) | Wachtwoorden, e-mail, VPN |
| [Super Productivity](https://super-productivity.com/) | Takenlijst en tijd bijhouden |
| [Feishin](https://github.com/jeffvli/feishin) | Muziekspeler |
| [VLC](https://www.videolan.org/) · [imv](https://sr.ht/~exec64/imv/) | Video en afbeeldingen bekijken |
| [Grayjay](https://grayjay.app/) | Video-app (Flatpak) |
| :lucide-wrench: [kitty](https://sw.kovidgoyal.net/kitty/) | Terminal (Stylix-kleuren, tabbalk met verloop) |
| :lucide-wrench: [btop](https://github.com/aristocratos/btop) | Systeemmonitor (Stylix-thema) |
| [Emote](https://github.com/tom-james-watson/Emote) | Emoji kiezen (++super+shift+b++) |
| [LocalSend](https://localsend.org/) | Bestanden delen op het thuisnetwerk (poorten staan open in de firewall) |
| [Wootility](https://wooting.io/wootility) | Instellingen voor het Wooting-toetsenbord |
| [virt-manager](https://virt-manager.org/) | Virtuele machines (libvirt + QEMU/KVM, TPM, USB doorgeven) |
| Steam | Gamescope-sessie, Proton-GE, GameMode |
| [Beyond All Reason](https://www.beyondallreason.info/) | RTS-game |

**Extra's per host**

- **pallidus** :lucide-monitor:: `r2modman`, Pandora Launcher.
- **theseus** :lucide-laptop:: Pandora Launcher, Cisco Packet Tracer 9, ONLYOFFICE, Wireshark (met de groep `wireshark` kan je verkeer opnemen zonder `sudo`; `dialout` geeft toegang tot USB-naar-serieel-adapters).

Flatpaks worden declaratief beheerd met [nix-flatpak](https://github.com/gmodena/nix-flatpak): wat er niet in staat, wordt verwijderd, en de rest wordt bijgewerkt bij een rebuild en elke week.

## Achtergronden

De verzameling achtergronden heeft een eigen repo, [`nixos-projects/wallpapers`](https://gitlab.com/nixos-projects/wallpapers) (met ook een map `greyscale/`), die binnenkomt als de flake-input `wallpapers` met `flake = false`. Zonder die foto's blijft de hoofdrepo klein, en hoeft niet elke rebuild 40 MB naar de Nix-store te kopiëren. Elke host kiest zijn achtergrond in `variables.nix` (`"${inputs.wallpapers}/japan.jpg"`), en Stylix haalt er het hele kleurenschema uit: desktop, apps, shell, login, opstartscherm en console.

De achtergrondkiezer van Noctalia (++super+shift+w++) toont dezelfde verzameling. Daar kiezen verandert alleen de foto; wil je ook andere kleuren, zet dan `wallpaper` in `variables.nix` en doe een rebuild.

!!! tip "Een achtergrond toevoegen"
    Commit hem in de wallpapers-repo en push. Voer daarna in SlashyOS `nix flake update wallpapers` en `fr` uit, en commit de nieuwe `flake.lock`.

## Gebruik {#usage}

Elke machine bouwt haar eigen host. Vanuit de hoofdmap van de repo:

```fish
# Op de machine zelf, de hostnaam wordt vanzelf gekozen:
fr                    # == nh os switch  (bouwt de host van deze machine)

# Of zeg zelf welke host:
sudo nixos-rebuild switch --flake .#pallidus
sudo nixos-rebuild switch --flake .#theseus

# Werk de inputs van de flake bij:
fu                    # == nix flake update (op deze flake)

# Opmaken, lint en controleren:
nix fmt
lint
nix flake check
```

**Bouwen zonder te wisselen** (een veilige proef, bijvoorbeeld de config van de laptop testen op de desktop):

```fish
nixos-rebuild build --flake .#theseus     # maakt ./result, verandert niets
```

!!! note "Bestanden die uit de repo blijven"
    Maak deze met de hand op elke machine:

    - `~/.ssh/config.d/*`: privé SSH-hosts (adressen, poorten, gebruikers). Geef ze `chmod 600`.
    - ntfy-toegangstoken: bewaard in de GNOME-keyring via secretspec (voer `secretspec set NTFY_TOKEN --provider keyring` uit in `~/.config/ntfy`).
    - `/var/lib/sbctl`: sleutels voor Secure Boot (`pallidus`, gemaakt met `sbctl`).

!!! tip "Een nieuwe host toevoegen"
    Een machine erbij (bijvoorbeeld `orion`)? Kopieer de map van de host die er het meest op lijkt (`pallidus` voor een desktop, `theseus` voor een laptop), hernoem de module-attributen (`<oud>Configuration/Home/Hardware` → `<nieuw>…`), zet `flake.variables.<nieuw>` en `slashyos.vars = self.variables.<nieuw>;` in het hostbestand, leg de echte `hardware.nix` van de machine erin, doe `git add` op de nieuwe bestanden, en dan `sudo nixos-rebuild switch --flake .#<nieuw>` op die machine. Dankzij de bundel `slashyos` is het nieuwe hostbestand ongeveer 20 regels. In de bundel zit `commonHardware`, dat uitgaat van een AMD-machine; voor iets anders verhuis je die import naar de AMD-hosts.

## Inputs & met dank aan

| Input | Gebruikt voor |
| ----- | -------- |
| [nixpkgs](https://github.com/nixos/nixpkgs) (`nixos-26.05`) | Pakketten |
| [flake-parts](https://github.com/hercules-ci/flake-parts) | De flake in modules verdelen |
| [import-tree](https://github.com/vic/import-tree) | `modules/` vanzelf laden |
| [nix-wrapper-modules](https://github.com/BirdeeHub/nix-wrapper-modules) | niri, Noctalia, kitty, btop, git en fastfetch declaratief inpakken |
| [nixos-hardware](https://github.com/NixOS/nixos-hardware) | De Framework-laptop afstellen (`theseus`) |
| [lanzaboote](https://github.com/nix-community/lanzaboote) | Secure Boot (`pallidus`) |
| [stylix](https://github.com/nix-community/stylix) (`release-26.05`) | Kleuren voor het hele systeem |
| [home-manager](https://github.com/nix-community/home-manager) (`release-26.05`) | Config per gebruiker |
| [nvf](https://github.com/notashelf/nvf) | Declaratieve Neovim |
| [nix-flatpak](https://github.com/gmodena/nix-flatpak) | Declaratieve Flatpaks |
| [zen-browser-flake](https://github.com/0xc000022070/zen-browser-flake) | Zen Browser (nog niet in nixpkgs) |
| [rycee/firefox-addons](https://nur.nix-community.org/repos/rycee/) | Browserextensies op een vaste versie |
| [wallpapers](https://gitlab.com/nixos-projects/wallpapers) | De achtergronden (`flake = false`) |
