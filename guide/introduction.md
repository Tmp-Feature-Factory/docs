# Introduction

**Helix** is a small focus timer desktop application. It exists to be a *realistic* multi-repo product for Feature Factory experiments: native binaries, CI, e2e screens, and published docs.

## Product at a glance

Helix helps you run Pomodoro-style focus blocks:

1. Set focus / break lengths on **Settings**
2. Press **Start focus** on **Timer**
3. Review completed blocks on **Sessions**
4. Check build identity on **About**

Under the hood the same `AppController` powers:

- the ImGui desktop window
- the headless HTTP API used by [`tests`](https://github.com/Tmp-Feature-Factory/tests)

## Repository map

| Repo | Role |
|------|------|
| [`core`](https://github.com/Tmp-Feature-Factory/core) | C++ desktop app + unit tests + CI |
| [`tests`](https://github.com/Tmp-Feature-Factory/tests) | Screen e2e against the control API |
| [`docs`](https://github.com/Tmp-Feature-Factory/docs) | This JAMstack documentation site |

## Design principles

- **One state machine** — screens and actions are named and stable
- **Headless parity** — anything the UI can do, the API can do
- **CI first** — unit, desktop build, e2e, and docs publish all run on GitHub Actions
