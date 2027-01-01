---
share: DS Network
description: "How my small Minecraft network for Java and Bedrock works."
---

# DS Network

A small **Minecraft network** for me and my friends, running on the [homelab](homelab.md). **Java and Bedrock** players join on the same address, a **Velocity** proxy sends them to the world they pick, and a **whitelist** keeps strangers out: new players ask on [join.errornoslash.be](https://join.errornoslash.be/en/), I get a push on my phone, and one tap lets them in.

!!! info "Repository"
    [github.com/ErrorNoSlash/mc-site](https://github.com/ErrorNoSlash/mc-site) · site on GitHub Pages · API in Node · Velocity plugin in Java

New here? The [player cheatsheet](ds-players.md) explains the commands and mods; staff have the [admin cheatsheet](ds-admins.md).

Both editions join on **`mc.errornoslash.be`**; the site at [join.errornoslash.be](https://join.errornoslash.be/en/) shows the status of every world and has the form to ask to join.

| Edition | Port |
| ------- | ---- |
| Java | `25565` (the default, no need to type it) |
| Bedrock | `19132` |

## How it works

```mermaid
flowchart LR
    java((Java)) --> velocity
    bedrock((Bedrock)) -- "Geyser" --> velocity
    velocity[Velocity proxy<br>+ DS Whitelist] --> survival[survival]
    velocity --> anarchy[anarchy]
    velocity --> old[survival-old]
    velocity --> limbo[limbo]
    site[join.errornoslash.be] -- "request" --> api[Whitelist API]
    api -- "push with buttons" --> ntfy[ntfy]
    api -- "whitelist.txt" --> velocity
```

1. A player fills in the form on the site: edition, name and a note saying who they are.
2. The **API** checks the name (Java names with Mojang), saves the request and pushes it to **ntfy** with *approve* and *deny* buttons.
3. One tap and the API writes the new whitelist. The **DS Whitelist** plugin on the proxy picks it up within seconds.
4. At the next login the player is let through, and the site shows they're in.

## Structure

```
mc-site/
├── site/              # join.errornoslash.be, on GitHub Pages
├── admin/             # the admin page, served by the API itself
├── api/               # the whitelist API (Node 26, no dependencies) + Dockerfile
├── velocity-plugin/   # the DS Whitelist plugin (Velocity 4, Java 25)
├── server/            # the Minecraft compose file, its fish scripts and config/
├── assets/            # the texts in both languages, and the README's animated SVGs
└── .github/           # deploy, test and plugin workflows, Dependabot
```

## The servers

Everything runs as one Docker stack on `thalamus`, pinned to exact versions:

| Container | Image / software | Job |
| --------- | ---------------- | --- |
| **Velocity** | `itzg/mc-proxy`, Velocity on Java 25 | the front door: every player connects here |
| **MC-survival**, **MC-anarchy**, **MC-survival-old** | Fabric 26.3 | the worlds |
| **MC-limbo** | NanoLimbo, 256 MB | the tiny lobby every player lands in first |
| **MC-luckperms-db** | MariaDB 13.1 | the ranks, shared by every world |
| **Whitelist-API** | Node 26 | requests, the whitelist, the status and the admin page |

### Plugins on the proxy

| Plugin | Why |
| ------ | --- |
| **Geyser** + **Floodgate** | Bedrock players, without a Java account |
| **ViaVersion** + **ViaBackwards** | newer and older clients on the same worlds |
| **LuckPerms** | the ranks |
| **Velocitab** | one tab list for the whole network, sorted by rank |
| **SmartRejoin** | sends you from the lobby back to the world you left |
| **DS Whitelist** | my own: the whitelist, see below |

### Mods on the worlds

| Mod | Why |
| --- | --- |
| **FabricProxy-Lite** | lets the worlds trust the proxy |
| **LuckPerms** | the ranks, per world |
| **Styled Chat** | rank badges in chat |
| **Essential Commands** | `/home`, `/tpa`, `/spawn`, `/back`, `/warp`, `/rtp` |
| **ServerCore** | performance |
| **spark** | finding out what's slow |
| **Chunky** | generating the world ahead of time |
| **Vanish** + **InvView** | staff tools: hiding, and looking into an inventory |
| **BlueMap** | the map of survival, opened with `/map` |
| **Simple Voice Chat** | proximity voice on survival, over its own UDP port (`24454`) |

## The site

[join.errornoslash.be](https://join.errornoslash.be/en/) is plain HTML, CSS and JavaScript on GitHub Pages, and looks like the game's title screen, with pixel fonts (**Minecraft**, **Monocraft** and **Pixelify Sans**).

- :lucide-activity: **Live status** of the proxy and every world: online, players, and who is on. A world that sleeps has three z's and wakes up when someone joins, one I turned off on purpose shows as **OFF** with a reason, an archived world under *archived*.
- :lucide-library: **The worlds stand on a bookshelf**, a book each: point at one and its cover turns open with who plays there, click it for the rest.
- :lucide-box: **An autumn meadow of blocks** turns behind the page, past a sun that stays in its place, drawn live with WebGL, with splash texts like the title screen. A slow device gets a less sharp picture, and a still one if that isn't enough. The ground covers the page until the meadow is there, and on the way to the map and the admin. The leaves are bushy like in [Better Leaves](https://modrinth.com/resourcepack/better-leaves), and the bark of trees close by has real ridges.
- :lucide-languages: **Dutch and English**: it opens in Dutch, a button in the menu goes to English. The texts sit in `assets/words.txt`, see [Two languages](personal-website.md#two-languages).
- :lucide-pencil-line: **The request form**, and a lookup to see whether your request went through.
- :lucide-app-window: **Popups grow out of the button** you press, and shrink back into it.
- :lucide-smartphone: Works on every screen, from phones to 4K.

## DS Whitelist plugin

The whitelist lives **at the proxy**, not on each world, so one list covers the whole network.

- Reads `whitelist.txt` written by the API, and re-reads it within a few seconds of every change.
- Turns away anyone not on it while the whitelist is **on**, and kicks online players who were removed.
- Notes every login in `seen.tsv`, so the admin page can list everyone who already plays here.
- Java players by **UUID**, Bedrock players by their Floodgate name.
- Fills in the server-list message with the Java versions ViaVersion accepts right now, so it never goes out of date.
- Built in GitHub Actions with a **signed build-provenance attestation**, so a jar can be checked before it goes on the server:

    ```fish
    gh attestation verify ds-whitelist-VERSION.jar -R ErrorNoSlash/mc-site
    ```

## The admin page

At `mc-api.errornoslash.be/admin/`, but only from the home network or Tailscale; anywhere else it's a 404.

- Approve or deny requests, add or remove players, **block** someone for good (with a private reason).
- Switch the whitelist **on** and **off**, and edit the kick message.
- :lucide-lock: Logging in takes the admin token **and** a 6-digit code from an authenticator app. The token is swapped for a session cookie, every login is pushed to ntfy, and too many wrong tries lock the address out.

## Ranks

Five ranks, the same on every world: **Owner**, **Admin**, **Mod**, **Regular** (20 hours played) and **Member**. LuckPerms keeps them in one database, so a rank given anywhere counts everywhere. They show in the tab list, above heads and in chat.

```fish
fish ~/Docker/stacks/minecraft/mc-site/server/ranks.fish            # makes the ranks, once
fish ~/Docker/stacks/minecraft/mc-site/server/ranks.fish NAME admin # gives a rank (after NAME joined once)
```

## Running it

The stack starts with **`mc-up`**, which decrypts the secrets with sops for that one command (see [Homelab → Secrets](homelab.md#secrets)). The rest is a handful of fish scripts in `server/`:

| Command | Does |
| ------- | ---- |
| `mc-up` | starts or updates the stack |
| `mc-logs` | the last lines of every server; `mc-logs survival` follows one, `-f` follows all, `-g word` filters |
| `mc-backup` | backs up the worlds and the whitelist; `--list`, `--keep N`, `--restore NAME` |
| `mc-backup --archive NAME` | packs a world away for good and stops its server; `--unarchive NAME` brings it back |
| `mc-off NAME reason` | turns a world off for a while; the site shows **OFF** with the reason |
| `mc-on NAME` | turns it back on (then `mc-up`) |

Updating after a change in the repo:

```fish
cd ~/Docker/stacks/minecraft/mc-site
git pull
mc-up
```

## Security

| Piece | How |
| ----- | --- |
| **API container** | unprivileged, read-only filesystem, no Linux capabilities, ¼ core and 256 MB at most |
| **API network** | its own Docker network, reaching only the proxy, ntfy and the game servers |
| **Plugin** | treats `whitelist.txt` as untrusted: size limits, every line checked |
| **Requests** | 3 an hour per address, and a hidden field for bots |
| **ntfy buttons** | signed links that work once and expire after 7 days |
| **Site** | HTTPS only and a strict Content-Security-Policy |
| **Workflows** | every action pinned to a commit SHA; Dependabot opens a pull request for every update |
