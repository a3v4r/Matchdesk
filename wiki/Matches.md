[Русский](Матчи)

# Matches

Matches are run by the [MatchZy](Plugins) plugin. Without it a server runs in [Vanilla mode](Servers#vanilla-mode).

## Team library

The "Teams" section: name, tag, flag (country code: RU, KZ, UA...) and a roster by SteamID. Any SteamID form is accepted: SteamID64, `STEAM_0:1:…`, `[U:1:…]` or a profile link.

Rosters go into the MatchZy config, team names into `mp_teamname_1/2`, tags show up in "Players". Without a roster, players take the slots themselves.

## Match setup

The "Match setup" section:

1. **Teams** - from the library or by hand (name and tag in game).
2. **Series format** - BO1-BO5, players per team.
3. **Maps and sides:**
   - "Yes, veto in game" - pick the veto map pool, the teams choose themselves;
   - "No, I set maps and sides here" - map and side for each game of the series.
4. **Knife round** and "Only let roster players in".
5. "Start". The match config goes to the server, the score and stats show up in the "Match" section.

The config itself is shown next to the form: copy or download it. The form is saved in this browser.

A match can also start without a config: players type `.ready` or a referee presses "Force start" in "Overview".

## During the match

The "Match" section:
- score, series maps, round history (the icon shows how the round was won), round timer;
- player stats: kills, deaths, assists, ADR, HS%, KAST, 1vX clutches;
- recent kills;
- pause and unpause.

Stats appear after the first round if the match was started from the panel.

"Overview" has quick actions: force start, restart match, pause, knife round on/off and warmup on/off. The warmup button shows whether warmup is on (the panel learns it from the server log); starting warmup asks for confirmation, because it interrupts a match in progress.

## Round restore

MatchZy saves a backup at the start of every round, so a match can go back to the start of any round played: "Match" → "Round restore" → pick a round → "Restore". After a restore the match is paused; unpause when the players are ready.

- Restore also works for a match without a config (`.ready` or `css_start`): the MatchZy fork adds this.
- The agent understands "restore 1 round" (to the start of the previous round) and "replay the current round" (to the start of the current one); it shows which round it will restore to and runs it after confirmation.
- Until a round is played on the map there are no restore points.
