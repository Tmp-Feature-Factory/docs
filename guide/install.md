# Install

## Build the desktop app

Requires CMake ≥ 3.16 and a C++17 compiler.

```bash
git clone https://github.com/Tmp-Feature-Factory/core.git
cd core
cmake -S . -B build -DHELIX_BUILD_GUI=ON -DHELIX_BUILD_TESTS=ON
cmake --build build -j
```

### Run

```bash
# macOS (unsigned .app)
open build/Helix.app

# Linux
./build/helix

# Windows
build\Release\Helix.exe
```

Code signing / notarization is not required for development builds.

### Automation mode (for e2e)

```bash
./build/helix --api --port 7420              # desktop window + port
./build/helix --headless --api --port 7420   # no window (CI), saves nothing
./build/helix --headless --api --data-dir /tmp/helix-test   # saves to this folder
```

### Docs screenshots

```bash
./build/Helix.app/Contents/MacOS/Helix --dump-screenshots ../docs/public/screenshots
# or on Linux:
./build/helix --dump-screenshots ../docs/public/screenshots
```

## Platform notes

| Platform | Output | Notes |
|----------|--------|-------|
| macOS | `Helix.app` | Unsigned app bundle |
| Windows | `Helix.exe` | Native Win32/OpenGL window |
| Linux | `helix` | `.desktop` + icon installed with `cmake --install` |
