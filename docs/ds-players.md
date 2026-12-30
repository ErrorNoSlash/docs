---
share: Player cheatsheet
description: "Every command and mod for players on DS Network."
---

# Player cheatsheet

Everything you can do on [DS Network](ds-network.md). Type commands in chat; Java and Bedrock both work.

## Getting around

| Command | Does |
| ------- | ---- |
| `/worlds` or `/menu` | pick a world |
| `/lobby` or `/hub` | back to the lobby |
| `/spawn` | go to spawn |
| `/rtp` | jump to a random spot, once a minute |
| `/back` | return to where you were, also after dying |
| `/bed` | go to your bed |
| `/warp tp NAME` | go to a warp |

Teleports wait 3 seconds and are cancelled if you take damage.

## Homes

A home is a spot you save and can teleport back to. Members get **2**, Regulars (20 hours played) get **3**.

| Command | Does |
| ------- | ---- |
| `/home set base` | save where you stand as `base` |
| `/home tp base` | go there |
| `/home delete base` | remove it |

## Friends and chat

| Command | Does |
| ------- | ---- |
| `/tpa NAME` | ask to teleport to someone |
| `/tpahere NAME` | ask someone to come to you |
| `/tpaccept` / `/tpdeny` | answer a request, within 60 seconds |
| `/msg NAME text` | private message |
| `/afk` | mark yourself as away |
| `/rules` | the server rules |

## Claims and parties

Claim the chunk you're standing in so others can't break it. This is [Open Parties and Claims](https://modrinth.com/mod/open-parties-and-claims); you don't need to install anything.

| Command | Does |
| ------- | ---- |
| `/oclaims claim` | claim this chunk |
| `/oclaims unclaim` | give it up |
| `/oparties create` | start a party |
| `/opm text` | message your party |
| `/opac` | your claim protection settings |

With the mod installed on Java, the apostrophe key (`'`) opens its menu.

## Extras

### Tree felling

Hold an axe, **crouch** and break one log. The whole tree comes down and the sapling is replanted. Without crouching you chop one log as usual.

### Vein mining

Mine an ore with a pickaxe that can harvest it, and the connected ores break with it.

### Graves

When you die, your items go into a grave. Click it to open it, or shift-click with an empty hand to take everything. `/graves` lists where yours are. Don't wait too long: after a while others can open it, and later the items drop.

### Player shops

1. Craft a **Trade Shop** from any 4 planks, 1 wool and 1 iron ingot.
2. Place it on top of or beside a chest or other container.
3. In the menu that opens, choose what you sell and the price.
4. Put your stock in the container.

To buy, click a shop and take the item. Shift moves it straight to your inventory.

## Voice chat (Java only)

Install [Simple Voice Chat](https://modrinth.com/plugin/simple-voice-chat) to talk to players near you. ++v++ opens its menu.

### Your own music and horns

With voice chat installed you can put an `.mp3` or `.wav` on a music disc or goat horn:

1. `/audioplayer filebin` and follow the link to upload. Anyone with the link can see the file.
2. Hold the disc or horn.
3. `/audioplayer apply ID` with the ID you were given.
