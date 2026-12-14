---
title: Changelog & Downloads
description: Release highlights and installer links for DevTask~.
---

All official Windows (`.exe`, `.msi`) and macOS (`_aarch64.dmg`, `_x64.dmg`) installers are published on [GitHub Releases](https://github.com/slickwit/dev-task/releases).

## v3.8.x — Encrypted Key Vault Window

- **Dedicated Key Vault Window:** Standalone frameless window for storing `.pem`, SSH keys, `.env`, certificates, and recovery folders encrypted on disk (`DTVAULT1` **Argon2id + AES-256-GCM** blobs).
- **Machine Lock & Custom Password:** Defaults to OS keyring + Windows Hello / PIN verification on Windows, or a portable Custom Vault Password, with live re-encryption when switching modes.
- **Drag & Drop Files & Folders:** Drop individual files or nested folders directly into the Key Vault window.
- **Password-Gated Reveal & Auto-Wiped Open Location:** Secrets stay masked until verified; **Open Location** decrypts into a temporary session directory that automatically wipes on lock or app exit.
- **Encrypted Backup Export/Import:** Optional **Include Encrypted Key Vault** toggle in Workspace Backup & Selective Export.
- **Toolchain & CI:** Updated to Node.js 26 LTS, `pnpm` 12, and `macOS 10.15` deployment target for `whisper.cpp` builds.

## v3.7.x — Live Sandboxed HTML Preview

- **HTML Live Preview Split Pane (`Ctrl+Alt+P`):** Side-by-side sandboxed `<iframe>` preview for `html` / `css` / `js` code blocks with **Full**, **Tablet**, and **Mobile** responsive presets and an opt-in sandboxed JS toggle.

## v3.6.0 — Clipboard Privacy & Faster Search

- **Privacy-Hardened Clipboard Ring:** Skips pre-launch clipboard contents and automatically filters out likely API keys, private keys, and Bearer tokens.
- **Instant `Ctrl+K` Search Caching:** Normalized plain-text caching and deferred palette queries for large note workspaces.

## v3.5.0 — Native Rust Whisper Voice Engine

- **Offline Real-Time Dictation:** Native Rust `cpal` lock-free audio capture + `whisper-rs` (`whisper.cpp` GGML `q5_1` models, Metal GPU on Apple Silicon) with sub-second draft decorations, model manager, and Meeting Audio mode.
