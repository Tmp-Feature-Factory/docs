# Desktop automation port

Helix is a desktop app. For automated UI tests it can also listen on `http://127.0.0.1:7420` when started with `--api`.

The port only accepts connections from the same computer.

That port drives the **same screens** as the native window (Timer, Sessions, Settings, About).

::: warning
With a window open, actions change your real settings and history, and `clear` erases the saved history. For tests, pass a temporary folder with `--data-dir`. With `--headless`, nothing is saved unless you pass `--data-dir`.
:::

## Endpoints

### `GET /health`

```json
{ "ok": true, "service": "helix", "version": "1.2.0" }
```

### `GET /api/state`

Full JSON snapshot: current screen, timer, settings, sessions. Each session looks like this:

```json
{
  "id": "sess-2",
  "startedAt": "2026-12-28T09:30:00Z",
  "focusSeconds": 312,
  "completed": false,
  "label": "Focus skipped"
}
```

- `startedAt` is when the focus block started, in UTC.
- `completed` is `false` for a skipped block.

### `GET /api/screens`

Catalog of screens with titles and allowed action ids.

### `POST /api/navigate`

```json
{ "screen": "settings" }
```

### `POST /api/action`

```json
{ "action": "start" }
```

### `POST /api/tick`

Advance the timer without waiting on wall clocks (used by e2e):

```json
{ "seconds": 60 }
```
