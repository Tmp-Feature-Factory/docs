# Suggested workflow

A typical deep-work loop:

```mermaid
flowchart LR
  A[Settings] --> B[Timer: Start focus]
  B --> C{Phase ends?}
  C -->|Yes| D[Sessions updated]
  D --> E[Start break]
  E --> B
  C -->|Pause| F[Resume later]
  F --> B
```

1. Open **Settings** — pick theme, set 25 / 5 (or shorter while testing)
2. Return to **Timer** — **Start focus**
3. When the phase completes, Helix appends a row on **Sessions**
4. **Start break**, then repeat

For Feature Factory workers, prefer `helix --headless` and drive the same flow through the [control plane API](/api/control-plane).
