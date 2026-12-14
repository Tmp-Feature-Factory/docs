# Screen actions

Actions are stable string ids. Unknown actions return HTTP 400.

## Global navigation

Available from every screen via `goto_*`:

- `goto_timer`
- `goto_sessions`
- `goto_settings`
- `goto_about`

## Per-screen

See [Screens](/guide/screens) for the full matrix. The e2e suite in [`tests`](https://github.com/Tmp-Feature-Factory/tests) asserts this catalog stays in sync with the binary.
