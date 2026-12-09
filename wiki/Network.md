[Русский](Сеть)

# Network

Matchdesk is made for a local network: referees, players and servers are on the same network as the panel PC.

## Ports

| Port | Who opens it | Where to change it |
|---|---|---|
| 3000 (TCP) | panel: referees | `matchdesk.ini` |
| 80 (TCP) | skins website: players | "Settings" → "Plugins" → "Skins website" |
| 27015 and up (UDP) | CS2 servers: players | each server has its own port and GOTV port |

## Firewall

Matchdesk adds the Windows Firewall rules by itself:
- "Matchdesk" - for `Matchdesk.exe` (panel and skins website). The exe offers it on the first run.
- "Matchdesk CS2 Server" - for `cs2.exe` from the panel's CS2 folder.

If the rules are missing, the "Firewall" row in the "Install/Update CS2" window says so, and "Allow" adds both rules (Windows asks for administrator rights).

## How servers reach the panel

Game servers also talk to the panel:
- MatchZy fetches the match config from it and sends match events;
- the server sends its log with the chat and player joins.

So the servers must reach the panel PC over the network. If they run on the same PC, this works on its own. For an [external server](Servers#external-servers) on another PC, check that the panel port opens from there.

## Internet

Needed only for:
- installing and updating CS2, plugins and steamcmd;
- the first download of the skins website pictures;
- the [AI agent](AI-agent), unless the model is local.
