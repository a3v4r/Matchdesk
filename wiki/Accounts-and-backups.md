[Русский](Аккаунты-и-бэкапы)

# Accounts and backups

## Accounts

- At first there is one shared account, `admin`. Its password is set in `matchdesk.ini` next to `Matchdesk.exe`.
- In "Users" `admin` creates personal accounts for referees.
- Everyone has the same full rights, except the [agent](AI-agent): only `admin` can use it.
- Changing a password or deleting a user ends their sessions at once.

## Action log

Every action in the panel is logged with the name of whoever did it; agent actions are marked separately. Recent actions are on "Overview", the whole log is in "Settings" → "General" → "Action Log".

## Backups

The "Backups" section saves the panel data and CS2 configs (`cfg`, MatchZy).

- "Create Backup" - right now.
- **Schedule:** daily, weekly (Sundays) or monthly (on the 1st); "Retention Limit" is how many automatic backups to keep.
- A backup can be downloaded, uploaded back ("Upload External") and restored.
- Deleting a backup cannot be undone.

Match round backups are a different thing, see [Matches](Matches#round-restore).
