[Русский](Частые-проблемы)

# Troubleshooting

### Windows does not let `Matchdesk.exe` run

The exe is not signed. In the "Windows protected your PC" window: "More info" → "Run anyway".

### Forgot the `admin` password

It is in `matchdesk.ini` next to `Matchdesk.exe`. Passwords of personal accounts are changed by `admin` in "Users".

### The panel does not open from another PC, or players cannot join a server

The firewall rules are missing. "Servers" → "Install CS2" (or "Update CS2") → the "Firewall" row → "Allow". Check that the devices are on the same network and the address is the panel PC's IP. See [Network](Network).

### Plugins do not load

- The "Plugins" page warns about Visual C++ Redistributable: install it or restart `Matchdesk.exe`, it offers to install it.
- Plugins can be changed only with all servers stopped. Stop the servers and try again.

### Skins are not applied

- Look at the WeaponPaints card in "Settings" → "Plugins". If it says "Skins are not applied", the plugin's gamedata is outdated after a CS2 update: wait for a WeaponPaints update (auto update installs it once the servers are stopped) or press "Check for updates".
- Skins change in game at once only while the player is on the server.
- You can ask the [agent](AI-agent): "Why are skins not applied?"

### `!site` shows an address that does not open

The computer name may not resolve on your network. Open the website by the panel PC's IP: `http://<IP>/` (or `http://<IP>:<port>/` if the website port is not 80). Open it from the computer you play from: sign-in goes by IP.

### Port 80 is taken

Change the skins website port in "Settings" → "Plugins" → "Skins website".

### No score, chat or stats in the panel

- The servers must reach the panel PC over the network: MatchZy takes the config from it and sends events, the server sends its log.
- Chat is gone - "Chat" → "Reconnect".
- Player stats appear after the first round and only for a match started from the panel.

### A round does not restore

There are no restore points until a round is played on the map. After a restore the match is paused: unpause it.

### A server does not start

- Servers do not start while plugins are being installed: wait.
- Check the server log: `game\csgo\console_server<ID>.log` in the CS2 folder.
- Another server may use the port: change it in the server settings.
