[Русский](Игроки-и-чат)

# Players and chat

## Players

The "Players" section has three tabs:

- **Live** - players on the server with ping (no bots or GOTV), the team tag from the [library](Matches#team-library). "Kick Player" and "Ban Player" buttons.
- **Join Logs** - a log from the server log, search by name or SteamID.
- **Bans** - one ban list for all panel servers: from 1 hour to permanent, reason, who issued it. "Unban" lifts a ban.

The panel learns a player's SteamID from the server log, once the server sends the line about the player joining. Until then the player cannot be banned.

## Chat

The "Chat" section:
- the game chat live and its history with search and a per-player filter;
- a message to all players: it goes to all chat with the [prefix](Plugins#chat-prefix);
- **templates** - ready texts: insert into the field or send at once;
- **auto messages** - a message on a timer (every N minutes). The panel sends them itself, no browser needed.

Chat reaches the panel through the server log. If messages stop showing up, press "Reconnect": the panel asks the server to send its log again. The server must reach the panel PC over the network, see [Network](Network).

## Console

The "Console" section is RCON with command hints (`Tab` or `→` completes, `↑` `↓` go through the history) and the live server log.
