---
title: Development Setup
description: How to set up your local environment, build DevTask~ from source, and submit pull requests.
---

Contributions, bug reports, and feature ideas are warmly welcome! Follow this guide to build and run **DevTask~** locally.

## Prerequisites

1. **Node.js 26+ (LTS)** and **pnpm 12+** (`npm i -g pnpm@12.29.0`)
   - Always use `pnpm` — never `npm` or `yarn`.
2. **Rust (stable)** via [rustup.rs](https://rustup.rs/).
3. **CMake + LLVM (`libclang`)** — required to compile `whisper-rs` (`whisper.cpp`) from source:
   - **Windows:**
     ```powershell
     winget install Kitware.CMake LLVM.LLVM
     # Set environment variable:
     $env:LIBCLANG_PATH = "C:\Program Files\LLVM\bin"
     ```
   - **macOS:**
     ```bash
     xcode-select --install
     brew install cmake
     ```
   - **Linux (Ubuntu / Debian):**
     ```bash
     sudo apt-get update
     sudo apt-get install -y cmake clang libclang-dev libwebkit2gtk-4.1-dev libappindicator3-dev librsvg2-dev patchelf
     ```

## Clone & Run in Dev Mode

```bash
git clone https://github.com/slickwit/dev-task.git
cd dev-task
pnpm install
pnpm tauri dev
```

This starts the Vite frontend dev server (`http://localhost:1420`) and compiles the native Rust Tauri desktop shell with hot reload.

## Pull Request Checklist & Verification

Before opening a pull request against [`slickwit/dev-task`](https://github.com/slickwit/dev-task):

1. **Respect domain & IPC boundaries** documented in [Architecture & IPC](/contributing/architecture/).
2. **Add or update unit tests** alongside your changes (`*.test.ts` for frontend logic, `#[cfg(test)]` in `src-tauri/src/services/*.rs` for Rust services).
3. **Run all CI verification gates locally:**

```bash
# Frontend TypeScript check, ESLint (@antfu/eslint-config), Vitest, and Vite multi-window bundle
pnpm types && pnpm lint && pnpm test && pnpm build

# Rust backend unit tests
cargo test --manifest-path src-tauri/Cargo.toml
```

:::tip[Auto-Fixing Code Style]
DevTask~ uses `@antfu/eslint-config` (tabs, double quotes, sorted imports). Run `pnpm exec eslint . --fix` to format imports and JSX indentation automatically.
:::
