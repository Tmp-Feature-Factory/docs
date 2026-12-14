# Introduction

**Helix** is a native desktop focus timer for macOS, Windows, and Linux.

![Helix Timer screen](/screenshots/timer.png)

## What it does

1. Set focus / break lengths on **Settings**
2. Press **Start focus** on **Timer**
3. Review completed blocks on **Sessions**
4. Check version and platform on **About**

The application is a compiled desktop binary (ImGui + GLFW). An optional local automation port mirrors the same screens for Gherkin e2e tests.

See the [Screens](/guide/screens) guide for a full tour with screenshots of every product surface.

## Repositories

| Repo | Role |
|------|------|
| [`core`](https://github.com/Tmp-Feature-Factory/core) | Desktop app + unit tests + CI artifacts |
| [`tests`](https://github.com/Tmp-Feature-Factory/tests) | Gherkin scenarios for desktop screens |
| [`docs`](https://github.com/Tmp-Feature-Factory/docs) | This documentation site |
