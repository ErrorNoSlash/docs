---
share: Admin cheatsheet
description: "Every command for the staff of DS Network."
---

# Admin cheatsheet

For staff on [DS Network](ds-network.md). Each rank can also do everything below it, including the [player commands](ds-players.md).

## Mod

| Command | Does |
| ------- | ---- |
| `/vanish` | hide on the whole network, run again to reappear |
| `/invsee NAME` | look in an inventory, also offline |
| `/endersee NAME` | look in an ender chest, also offline |
| `/top` | go to the highest block above you |
| `/enderchest` | open your ender chest anywhere |
| `/workbench` | open a crafting table anywhere |
| `/nickname set NAME` | chat nickname, colours allowed |
| `/server NAME` | jump straight to a world |

Mods get **5** homes and can teleport to other players' homes (type `/home` and press ++tab++).

!!! note
    `/invsee` and `/endersee` need you to be in a world, not the lobby. Mods can look but not take.

## Admin

| Command | Does |
| ------- | ---- |
| `/vanish on NAME` / `/vanish off NAME` | hide or show someone else |
| `/vanish reload` | reload the Vanish settings |
| `/velocitab reload` | reload the tab list |
| `/warp set NAME` | make a warp where you stand |
| `/warp delete NAME` | remove a warp |
| `/spawn set` | move spawn to where you stand |

Admins get **10** homes, every Essential Commands command, and can take items with `/invsee`. Nobody can open an owner's inventory.

## Owner

### In game

| Command | Does |
| ------- | ---- |
| `/lp user NAME info` | show someone's rank |
| `/lp user NAME parent set mod` | set a rank: `default`, `regular`, `mod`, `admin`, `owner` |

### Whitelist

Join requests arrive as a phone notification with **approve** and **deny**. The admin page (home network or Tailscale only) also lists players, blocks them and switches the whitelist on or off.

### On the server

Run these on `thalamus`.

| Command | Does |
| ------- | ---- |
| `mc-up` | start the stack and apply changes |
| `mc-logs survival` | follow a world's log (also `proxy`, `api`) |
| `mc-backup` | back up everything |
| `mc-backup survival` | back up one world |
| `mc-backup --restore NAME` | restore a backup |
| `mc-off anarchy back later` | switch a world off, with a reason |
| `mc-on anarchy` | allow it again, then `mc-up` |
| `mc-update --check` | look for mod updates |

```fish
# give a rank from the shell (the player must have joined once)
fish ~/Docker/stacks/minecraft/mc-site/server/ranks.fish NAME mod
```
