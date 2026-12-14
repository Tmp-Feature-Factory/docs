# Install

## Build from source

Requires CMake ≥ 3.16 and a C++17 compiler.

```bash
git clone https://github.com/Tmp-Feature-Factory/core.git
cd core
cmake -S . -B build -DHELIX_BUILD_GUI=ON -DHELIX_BUILD_TESTS=ON
cmake --build build -j
./build/helix
```

### Headless / CI mode

```bash
cmake -S . -B build -DHELIX_BUILD_GUI=OFF
cmake --build build -j
./build/helix --headless --port 7420
```

## Platform notes

| Platform | GUI | Notes |
|----------|-----|-------|
| macOS | ImGui + GLFW + OpenGL | AppleClang works out of the box |
| Windows | ImGui + GLFW + OpenGL | MSVC or clang-cl; Winsock for the API |
| Linux | ImGui + GLFW + OpenGL | Needs `libgl`, X11 cursor/randr/xi packages |

CI uploads desktop binaries as workflow artifacts for each OS.
