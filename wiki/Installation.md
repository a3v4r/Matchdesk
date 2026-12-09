[Русский](Установка)

# Installation

## Requirements

- A PC with Windows 10 or 11. It runs the panel, the CS2 server and the skins website.
- 85 GB of free space on the drive the CS2 server goes to (the server itself is about 60 GB).
- Internet while CS2 and the plugins are installed. The tournament then runs on the local network.

## First run

1. Download `Matchdesk.exe` from [Releases](https://github.com/a3v4r/Matchdesk/releases) and put it in a permanent folder, for example `C:\Matchdesk`. Nothing needs to be installed.
2. Run `Matchdesk.exe`. The file is not signed, so Windows may show "Windows protected your PC": "More info" → "Run anyway".
3. The exe does the rest:
   - unpacks the panel next to itself into `app\`;
   - creates `matchdesk.ini` with the port and the password of the `admin` account, shown in the window;
   - offers to install Microsoft Visual C++ Redistributable (Metamod and CounterStrikeSharp do not load without it) and to allow the panel in Windows Firewall. Each question waits 15 seconds and defaults to "yes". Windows asks for administrator rights;
   - shows the panel addresses.
4. Keep the window open: it is the running panel. If the panel crashes, the exe restarts it after 5 seconds.
5. Open `http://<this PC's IP>:3000` from any device on the same network and sign in as `admin`.

Next: [Servers](Servers) → "Install CS2", then [Plugins](Plugins), then "Create Server". With the [AI agent](AI-agent) connected, one sentence does it: "Install all plugins, create a server and start it".

## Files next to the exe

| Path | What it is |
|---|---|
| `app\` | the panel itself, unpacked from the exe; do not edit |
| `data\` | panel data: servers, users, settings, teams, bans, action log, backups, plugin cache and the skins website's pictures |
| `matchdesk.ini` | panel port and the `admin` password |

The CS2 server is installed to `C:\cs2server\cs2` by default. The folder can be changed in "Settings" → "Server Engine".

## Updating

Replace `Matchdesk.exe` with the new one from Releases and run it. The exe sees a different build and unpacks the new panel by itself; `data\` and `matchdesk.ini` stay as they were. Game servers keep running.

## Without the exe

On Linux or with your own Node.js 22.13+, run the panel from the `matchdesk-<version>-app.zip` archive in Releases: `node server.js` in the unpacked folder.

| Variable | Purpose |
|---|---|
| `PANEL_PASSWORD` | `admin` password; without it sign-in is off and the panel is open to the whole network (development only) |
| `PORT`, `HOSTNAME` | panel port and address, for example `3000` and `0.0.0.0` |
| `PANEL_DATA_DIR` | data folder, `./data` by default |
| `CS2_DIR` | CS2 server folder if it is not set in the settings |

Installing CS2, plugins and starting servers are made for Windows.
