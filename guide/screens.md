# Screens

Helix ships four first-class screens in the desktop window. Navigation is available from the top bar, or via the optional automation port (`POST /api/navigate` / `goto_*`) used by Gherkin e2e.

## Timer

Primary workspace. Shows the countdown, current phase (`idle` / `focus` / `break` / `paused`), and completed focus count.

![Helix Timer screen in standby](/screenshots/timer.png)

| Action | Effect |
|--------|--------|
| `start` | Begin a focus block |
| `pause` / `resume` | Pause or continue |
| `skip` | End early and record partial session |
| `reset` | Return to idle |
| `start_break` | Begin short or long break |

While a focus block is live, the chronograph shows **FOCUS LOCK** with Pause / Skip / Reset:

![Helix Timer screen during a focus lock](/screenshots/timer-running.png)

## Sessions

Chronological history of focus blocks with total focus time. `clear` wipes the in-memory history.

![Helix Sessions screen with session log](/screenshots/sessions.png)

## Settings

| Control | Action ids |
|---------|------------|
| Theme | `theme_ember`, `theme_frost`, `theme_moss` |
| Focus length | `focus_plus`, `focus_minus` |
| Break length | `break_plus`, `break_minus` |
| Sound | `toggle_sound` |

Themes appear in the UI as **Plasma** / **Cryo** / **Ion** (see [Themes](/guide/themes)).

![Helix Settings screen with chromatic field](/screenshots/settings.png)

## About

Shows product name, semantic version (`HELIX_VERSION`), and the compile-time platform (macOS / Windows / Linux).

![Helix About screen](/screenshots/about.png)
