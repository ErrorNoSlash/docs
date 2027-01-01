---
share: Homelab
description: "How my home server runs on NixOS and Docker, with every part of it in git."
---

# Homelab

My home server, **`thalamus`**. It runs **NixOS** for the machine itself and **Docker** for the apps on top, and every part of it lives in git: if it isn't in a repo, it isn't on the server. Secrets are encrypted with **[sops](https://github.com/getsops/sops)** and never touch the disk in plain text, nothing is reachable from the internet except through one reverse proxy, and admin pages only exist at home or over **Tailscale**.

The redesign that got it here is written up on the blog: [Inside my redesigned homelab](https://blog.errornoslash.be/blog/redesign-homelab-v1/).

!!! info "Repository"
    NixOS config on [GitLab](https://gitlab.com/nixos-projects/nix-homelab) · Docker stacks in a separate repo · NixOS + Docker · 1 server

## Two repos, one source of truth

| Repo | Lives in | Describes |
| ---- | -------- | --------- |
| **NixOS config** | `~/nixos-config` | the machine: users, packages, the firewall, SSH, Tailscale, Docker itself, and the encrypted `secrets.yaml` |
| **Docker stacks** | `~/Docker` | the apps: one folder per service with its own compose file, plus the config files the services read |

Changing the machine means editing a file and running a rebuild; every change is a commit that can be rolled back. The split is simple: **NixOS takes care of the machine, Docker takes care of the apps.** If the server died, a fresh NixOS install plus both repos would bring everything back.

The NixOS config uses the same layout as [SlashyOS](slashyos.md): features grouped by concern under `modules/features/`, for example:

```
nixos-config/
├── secrets.yaml                  # sops-encrypted: tokens, passwords, API keys
└── modules/
    └── features/
        └── system/
            ├── networking.nix    # firewall: what is open, and for which network
            ├── quiet.nix         # a slow, cool processor at night, the heavy jobs at noon
            ├── security.nix      # SSH and other hardening
            ├── services.nix      # Tailscale and other system services
            └── ...
```

## Secrets

All passwords and tokens live in **one encrypted file**, `secrets.yaml`, inside the NixOS repo. It's encrypted, so the repo can be pushed anywhere without leaking anything.

- **Starting a stack** decrypts the secrets straight into the environment of that one command with `sops exec-env`. They're never written to disk in plain text. The Minecraft stack, for example, starts with an alias:

    ```fish
    # mc-up: decrypt the secrets for this one command and (re)start the stack
    env -C ~/Docker/stacks/minecraft sops exec-env ~/nixos-config/secrets.yaml 'docker compose up -d'
    ```

- **A new secret** is generated and stored in one go, without ever being printed:

    ```fish
    sops set ~/nixos-config/secrets.yaml '["NEW_TOKEN"]' "\"$(head -c 32 /dev/urandom | sha256sum | cut -d' ' -f1)\""
    ```

- Config that apps keep in their own folders (an API key typed into a web UI, for example) stays out of git with a `.gitignore` in that stack's folder.

## The front door

```mermaid
flowchart LR
    internet((Internet)) --> opn[OPNsense firewall]
    opn -- "80 / 443" --> npm[Nginx Proxy Manager]
    opn -- "game ports" --> mc[Minecraft proxy]
    home((Home network)) --> npm
    ts((Tailscale)) --> npm
    npm -- "Internal network" --> apps[Apps]
    npm -. "home & vpn only" .-> admin[Admin pages]
```

| Piece | Job |
| ----- | --- |
| **OPNsense** | the firewall in front of everything; only a handful of ports are forwarded to the server |
| **Nginx Proxy Manager** | the only way in for websites: every app gets a subdomain with a Let's Encrypt certificate |
| **Tailscale** | the way into the home network from outside: the server shares `10.0.0.0/24` with my other Tailscale devices (a subnet route), and the firewall trusts the `tailscale0` interface as a whole |
| **SSH** | only from the home network; from outside, over Tailscale |

### Who can reach what

There are three levels:

| Level | How | Examples |
| ----- | --- | -------- |
| :lucide-globe: **Public** | a normal DNS record and a proxy host | the apps friends and family use, the Minecraft site's API |
| :lucide-house: **Home & Tailscale** | the proxy host has the **home & vpn** access list: it allows `10.0.0.0/24` (home), `100.64.0.0/10` and `fd7a:115c:a1e0::/48` (Tailscale IPv4 and IPv6) and blocks everything else | admin pages, like the Minecraft admin page |
| :lucide-lock: **Home & Tailscale + login** | the access list **and** an [Authentik](https://goauthentik.io) login in front (forward auth) | Achew |

For the private ones, the DNS record points at the server's **home address** instead of the public one. From the internet the name leads nowhere, at home it goes straight to the server, and over Tailscale it works through the subnet route. The access list is the second lock, in case someone reaches the proxy with that name anyway.

## Services

Every app sits on one shared Docker network, `Internal`, together with the proxy. Databases get a small network of their own that only their app can see (`docker_immich-db`, `docker_nextcloud-db`, …), so the proxy never reaches a database directly. Two addresses are fixed: the proxy's, because apps trust exactly that one, and Authentik's, because the proxy looks it up only once.

| Service | What for |
| ------- | -------- |
| **Nginx Proxy Manager** | reverse proxy and certificates |
| **Authentik** | single sign-on for apps that support it, and the login in front of apps that don't; the login page, the dashboard and the admin pages look like my [portfolio](personal-website.md), with custom CSS and a small script for the planet (`custom.css` and `Templates/base/noscript.html` in its folder) |
| **Anubis** | a proof-of-work check that keeps scrapers out |
| **Glance** | the start page: services with their status, server stats, news |
| **Beszel** | CPU, memory, disk and container stats over time |
| **Diun** | tells me when a newer image is out |
| **ntfy** | my own push notifications to my phone |
| **Umami** | privacy-friendly visitor stats for my sites |
| **Immich** | photos |
| **Nextcloud** | files and calendars |
| **FileBrowser** | a quick view of the server's files |
| **Navidrome** | music |
| **Audiobookshelf** | audiobooks |
| **Achew** | finds and fixes audiobook chapters, and saves them back to Audiobookshelf |
| **Kavita** | comics and books |
| **FreshRSS** | RSS reader |
| **SearXNG** | private search |
| **KitchenOwl** | recipes and shopping lists |
| **Home Assistant** | the house |
| **Matrix + Element** | chat, with Synapse Admin for managing it |
| **DS Network** | the Minecraft network, with a page of its own: [DS Network](ds-network.md) |

## Knowing when something breaks

- **ntfy** pushes to my phone, for example a join request on the Minecraft server (with approve and deny buttons) or a login on its admin page.
- **Glance** checks every service and shows a tick or a warning. Private services are checked over the `Internal` network (`check-url: http://Achew:8000`), not through the proxy, so the access list and logins don't get in the way of the check.
- **Beszel** keeps the history of CPU, memory and disk, so a slow day can be traced back.
- **Healthchecks** expects regular pings from scheduled jobs, and complains when one doesn't arrive.

## Updates

- Every image and every mod is **pinned to an exact version**, so a restart never pulls in something new by surprise.
- **Diun** notices new images, and in the repos that have it, **Dependabot** opens a pull request for each update. I read the release notes, merge, and pull on the server:

    ```fish
    cd ~/Docker
    git pull
    cd stacks/<name>
    docker compose pull
    docker compose up -d
    ```

## Adding a service

The steps, the way [Achew](https://github.com/SirGibblets/achew) went in:

1. **A stack folder** in the Docker repo, with a compose file that joins `Internal` and publishes **no port**; the proxy is the only thing that talks to it:

    ```yaml
    services:
      achew:
        image: sirgibblets/achew:latest
        container_name: Achew
        networks:
          - Internal
        volumes:
          - ./config:/achew/app/config               # its settings (kept out of git)
          - ./cache:/root/.cache/huggingface/hub     # downloaded models
        mem_limit: 4g
        restart: unless-stopped

    networks:
      Internal:
        external: true
    ```

2. **DNS** in Cloudflare, *DNS only*: the public address for a public app, the home address for a private one.
3. **A proxy host** in Nginx Proxy Manager: `achew.errornoslash.be` → `Achew:8000`, WebSockets on, the **home & vpn** access list for a private app, and a certificate.
4. **Authentik**, if it needs a login and has none of its own: an application with a proxy provider in *Forward auth (single application)* mode, bound to my user, added to the embedded outpost, and the forward-auth snippet in the proxy host.
5. **A Glance tile**, with `check-url` pointing at the container over `Internal`.
6. **Commit** the stack, `glance.yml` and the proxy host's config.

## What's next

- [ ] **Off-site backups.** Backups exist, but they still live on the same machine.
- [ ] **GeoIP blocking** on the firewall.
- [ ] More pages about the individual stacks.
