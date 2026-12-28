# Saved data

Helix saves your session history and settings (focus length, break length, theme, sound) after every change, so even a forced quit doesn't lose them. A timer that is running when Helix closes is not restored.

## Where it is stored

| Platform | Default folder |
|----------|----------------|
| macOS | `~/Library/Application Support/Helix` |
| Windows | `%APPDATA%\Helix` |
| Linux | `$XDG_DATA_HOME/helix`, or `~/.local/share/helix` |

The folder holds `settings.txt` and `sessions.tsv`. To use another folder, start Helix with `--data-dir <dir>`.

Don't run two windows on the same folder: the last one to save wins.

## Clearing your history

**Clear history** on the Sessions screen also clears the saved history. It keeps any `.bak` files, which may still contain old sessions. Delete them from the folder to remove everything.

## Damaged or unreadable files

Helix always starts, even when a file is damaged. It keeps what it can read and copies the original to `.bak` (then `.bak.1`, and so on).

If a file can't be read, was saved by a newer version of Helix, or can't be backed up, Helix logs a warning and leaves that file unchanged. Your changes to it are then not saved until the problem is fixed and Helix is restarted.
