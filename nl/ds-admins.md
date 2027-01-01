---
share: Spiekbriefje voor beheerders
description: "Elk commando voor het team van DS Network."
---

# Spiekbriefje voor beheerders

Voor het team van [DS Network](ds-network.md). Elke rank kan ook alles van de ranks eronder, met de [commando's voor spelers](ds-players.md) erbij.

## Mod

| Commando | Doet |
| ------- | ---- |
| `/vanish` | onzichtbaar op het hele netwerk, nog eens om terug te verschijnen |
| `/invsee NAAM` | kijk in een inventory, ook offline |
| `/endersee NAAM` | kijk in een ender chest, ook offline |
| `/top` | ga naar het hoogste blok boven je |
| `/enderchest` | open overal je ender chest |
| `/workbench` | open overal een werkbank |
| `/nickname set NAAM` | bijnaam in de chat, kleuren mogen |
| `/server NAAM` | spring meteen naar een wereld |

Mods krijgen **5** homes en kunnen teleporteren naar de homes van andere spelers (typ `/home` en druk op ++tab++).

!!! note "Let op"
    Voor `/invsee` en `/endersee` moet je in een wereld zijn, niet in de lobby. Mods kunnen kijken maar niets nemen.

## Admin

| Commando | Doet |
| ------- | ---- |
| `/vanish on NAAM` / `/vanish off NAAM` | verberg of toon iemand anders |
| `/vanish reload` | laad de instellingen van Vanish opnieuw |
| `/velocitab reload` | laad de spelerslijst opnieuw |
| `/warp set NAAM` | maak een warp waar je staat |
| `/warp delete NAAM` | haal een warp weg |
| `/spawn set` | verplaats spawn naar waar je staat |

Admins krijgen **10** homes, elk commando van Essential Commands, en kunnen dingen nemen met `/invsee`. Niemand kan de inventory van een owner openen.

## Owner

### In het spel

| Commando | Doet |
| ------- | ---- |
| `/lp user NAAM info` | toon iemands rank |
| `/lp user NAAM parent set mod` | geef een rank: `default`, `regular`, `mod`, `admin`, `owner` |

### Whitelist

Aanvragen komen binnen als melding op je telefoon, met knoppen voor **ja** en **nee**. De beheerpagina (alleen thuis of via Tailscale) toont ook spelers, blokkeert ze en zet de whitelist aan of uit.

### Op de server

Voer deze uit op `thalamus`.

| Commando | Doet |
| ------- | ---- |
| `mc-up` | start de stack en pas wijzigingen toe |
| `mc-logs survival` | volg de log van een wereld (ook `proxy`, `api`) |
| `mc-backup` | maak een back-up van alles |
| `mc-backup survival` | maak een back-up van één wereld |
| `mc-backup --restore NAAM` | zet een back-up terug |
| `mc-off anarchy straks terug` | zet een wereld uit, met een reden |
| `mc-on anarchy` | sta ze weer toe, daarna `mc-up` |
| `mc-update --check` | zoek updates van mods |

```fish
# geef een rank vanuit de shell (de speler moet één keer binnen geweest zijn)
fish ~/Docker/stacks/minecraft/mc-site/server/ranks.fish NAAM mod
```
