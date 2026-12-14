# Introduction

**Helix** is a native desktop focus timer for macOS, Windows, and Linux.

## What it does

1. Set focus / break lengths on **Settings**
2. Press **Start focus** on **Timer**
3. Review completed blocks on **Sessions**
4. Check version and platform on **About**

The application is a compiled desktop binary (ImGui + GLFW). An optional local automation port mirrors the same screens for Gherkin e2e tests.

## Repositories

| Repo | Role |
|------|------|
| [`core`](https://github.com/Tmp-Feature-Factory/core) | Desktop app + unit tests + CI artifacts |
| [`tests`](https://github.com/Tmp-Feature-Factory/tests) | Gherkin scenarios for desktop screens |
| [`docs`](https://github.com/Tmp-Feature-Factory/docs) | This documentation site |
