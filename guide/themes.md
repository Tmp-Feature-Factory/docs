# Themes

Helix ships three futuristic chromatic fields (shown in Settings as Plasma / Cryo / Ion):

| Id | UI label | Feel | Accent |
|----|----------|------|--------|
| `ember` | Plasma | Hot magenta / neon | Magenta |
| `frost` | Cryo | Cold focus | Cyan |
| `moss` | Ion | Calm recovery | Mint |

```bash
curl -X POST http://127.0.0.1:7420/api/action \
  -H 'Content-Type: application/json' \
  -d '{"action":"theme_frost"}'
```
