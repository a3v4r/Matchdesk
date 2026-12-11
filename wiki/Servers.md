[Русский](Серверы)

# Servers

## Installing and updating CS2

"Servers" → "Install CS2" (when CS2 is already there, the button is "Update CS2 (steamcmd)").

- If steamcmd is missing, the panel downloads it. It installs and updates the dedicated server.
- Before the first install the panel checks for 85 GB of free space. Another folder can be picked in "Settings" → "Server Engine".
- The first download is about 60-75 GB, regular updates are faster.
- Stop all CS2 servers on this PC before updating. A CS2 game client open on the same PC does not get in the way.
- The window can be closed: the update keeps running, and progress shows when you reopen it. If you cancel, downloaded files are kept and the next update fetches the rest.
- The panel hooks Metamod into `gameinfo.gi` by itself.

The same window has a "Firewall" row. Press "Allow" so other PCs can reach the panel, the skins website and the servers. More in [Network](Network).

## Create a server

"Servers" → "Create Server". A three-step wizard:

**Details**
- name, server port (the panel suggests the first free one, starting from "Default Server Port" in the settings);
- RCON password (auto-generated if empty), server password (empty for public).

**Map**
- initial map or a Workshop map ID;
- game mode: Competitive, Casual, Wingman, Deathmatch, Arms Race, Demolition, Training or Custom.

**Advanced**
- max players, SourceTV and the GOTV port;
- GSLT token (only for a server on the internet), VAC, LAN mode (`sv_lan 1`);
- hibernation (saves CPU when empty), CPU priority;
- hide the console window, restart on crash;
- additional launch arguments and cfg lines.

Server output goes to `game\csgo\console_server<ID>.log`. Settings can be changed later ("Edit") and apply on the next start.

All panel servers run from one CS2 install and share one set of plugins.

## Starting, stopping, crashes

- `cs2.exe` runs without a console window. With "Restart on crash" a crashed server comes back up.
- Servers keep running while the panel restarts or updates.
- Card statuses: online, starting, stopping, offline, crashed.
- "Overview" shows status, map, players and ping, charts and quick actions: force start, restart match, pause, knife round, warmup and your own command buttons.

## External servers

"Connect" adds a server started outside the panel: on another PC or from a .bat file. The panel works with it over RCON: console, chat, players, match. Installing plugins on it and starting it stay with you.

## Vanilla mode

A server without MatchZy (or with MatchZy turned off) runs in Vanilla mode: instead of starting a match through the plugin, the panel sends plain CS2 commands over RCON.

- **Rules:** 5v5 (MR12, MR3 overtime with $12,500, 20 s freeze time) or 2v2 Wingman (MR8, MR3 overtime with $10,000, 10 s freeze time).
- **Start:** warmup with these rules, then a knife round or straight to the game.
- **After the knife** pick what the winners chose: "Stay" or "Switch sides".
- **Round rollback** through CS2 backups (`mp_backup_restore_load_file`).

## Deleting a server

Server numbers are reused. So on delete the panel wipes the match, chat and join history of that server, and a new server with the same number starts clean.
