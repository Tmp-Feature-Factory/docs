# Desktop automation port

Helix is a desktop app. For automated UI tests it can also listen on `http://127.0.0.1:7420` when started with `--api`.

That port drives the **same screens** as the native window (Timer, Sessions, Settings, About).

## Endpoints

### `GET /health`

```json
{ "ok": true, "service": "helix", "version": "1.2.0" }
```

### `GET /api/state`

Full JSON snapshot: current screen, timer, settings, sessions.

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
