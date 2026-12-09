[Русский](Плагины)

# Plugins

"Settings" → "Plugins". There is one set for every server on this PC, and it can be changed only with all servers stopped. Servers do not start while an install is running.

| Plugin | Source | What for |
|---|---|---|
| Metamod | alliedmods | loader, needed by CounterStrikeSharp |
| CounterStrikeSharp | official releases, the `with-runtime` build | platform for MatchZy and WeaponPaints |
| [MatchZy](https://github.com/a3v4r/MatchZy-Patched) | fork for LAN tournaments | matches, veto, stats, round backups |
| [WeaponPaints](https://github.com/a3v4r/cs2-WeaponPaints-sqlite) | SQLite fork | skins, knives, gloves, agents; the [skins website](Skins-website) |

Turn on MatchZy and, if you want skins, WeaponPaints. Metamod and CounterStrikeSharp are turned on by themselves: MatchZy and WeaponPaints need CounterStrikeSharp, which needs Metamod.

Without MatchZy the panel servers run in [Vanilla mode](Servers#vanilla-mode).

## Updates

- With the "Check for updates" button or by themselves: the "Automatic updates" switch (on by default).
- Every 3 hours the panel checks the releases and downloads new versions in the background. It installs them only when no server is running: at once or right before the next server start.
- Files in `cfg/` and `configs/` are not overwritten: your plugin settings stay.
- The previous version is kept for rollback.

## Turning off and removing

Turning a plugin off does not delete it:
- the plugin moves to `plugins/disabled`;
- the CounterStrikeSharp `.vdf` moves to `addons/metamod/disabled`;
- Metamod is removed from `gameinfo.gi`.

Deleting from disk is a separate button.

## Warnings on the cards

- **No Visual C++ Redistributable (x64).** Metamod and CounterStrikeSharp do not load without it. Install it as an administrator or restart `Matchdesk.exe`: it offers to install it.
- **Skins are not applied (WeaponPaints).** Usually the plugin's gamedata is outdated after a CS2 update. The panel looks for this error in recent WeaponPaints logs and shows it on the card. The warning goes away by itself once a plugin update with new gamedata is installed.
- **FollowCS2ServerGuidelines.** Skins work only with `false` in the CounterStrikeSharp `configs/core.json`. While WeaponPaints is on, the panel sets `false` before every server start.

## Chat prefix

"Settings" → "General" → "Chat Prefix", `Server` by default. The panel writes it to the MatchZy and WeaponPaints settings on save and before every server start; MatchZy on running servers picks it up at once.
