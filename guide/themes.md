# Themes

Helix includes three flat accent themes (no gradients — matches Feature Factory visual rules when embedded in factory UIs):

| Theme | Feel | Accent |
|-------|------|--------|
| `ember` | Warm default | Coral / orange |
| `frost` | Cool focus | Blue |
| `moss` | Calm recovery | Green |

Change theme from **Settings** or:

```bash
curl -X POST http://127.0.0.1:7420/api/action \
  -H 'Content-Type: application/json' \
  -d '{"action":"theme_frost"}'
```
