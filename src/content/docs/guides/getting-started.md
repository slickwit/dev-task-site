---
title: Getting Started
description: Download, install, and start using DevTask~ on Windows and macOS.
---

**DevTask~** is a local-first desktop developer scratchpad, encrypted **Key Vault**, code snippets manager, offline voice workspace, and always-on-top Todo tracker — built with **Tauri v2**, **React 19**, and **Rust**.

Unlike traditional note apps or browser scratchpads, DevTask~ automatically persists everything locally on your machine with zero sign-up or cloud account required.

## Download & Install

Grab the latest pre-built installer for your platform from the [Homepage Downloads section](/#downloads) or directly from [GitHub Releases](https://github.com/slickwit/dev-task/releases):

| Platform | Architecture | Installer | Recommended For |
| --- | --- | --- | --- |
| **Windows 10 / 11** | `x64` (64-bit) | `-setup.exe` (NSIS) | Standard Windows desktop installation |
| **Windows 10 / 11** | `x64` (64-bit) | `.msi` | Enterprise / MSI package managers |
| **macOS 10.15+** | `aarch64` (Apple Silicon) | `_aarch64.dmg` | M1, M2, M3, M4 Macs (includes Metal GPU Whisper) |
| **macOS 10.15+** | `x64` (Intel) | `_x64.dmg` | Intel-based Macs |

:::tip[First-Launch OS Prompts]
Because DevTask~ is an independent open-source app distributed without paid Apple/EV code-signing certificates:
- **Windows SmartScreen:** Click **More info → Run anyway** on the first installer run.
- **macOS Gatekeeper:** Drag **DevTask~** into `/Applications`, then **Right-click → Open** (or run `xattr -cr /Applications/dev-task.app` if macOS reports the app as unverified).
:::

## Core Workflow in 60 Seconds

1. **Summon Anywhere (`Ctrl+Shift+Space`):** DevTask~ lives quietly in your system tray. Press `Ctrl+Shift+Space` from any IDE, browser, or terminal to summon or hide it instantly.
2. **Write & Paste Freely:** Notes auto-save locally as you type and automatically derive smart titles for untitled notes. Paste Markdown or URLs directly into the editor.
3. **Search Everything (`Ctrl+K` / `Cmd+K`):** Open the **Command Palette** to full-text search across note titles, bodies, and code blocks — or type `>` to run any workspace command.
4. **Protect Sensitive Secrets:**
   - Lock individual notes with `Ctrl+Shift+L` (**Argon2id + AES-256-GCM**).
   - Store `.pem`, SSH keys, `.env`, and recovery files inside the dedicated **[Key Vault](/guides/key-vault-and-encryption/)** window.
5. **Back Up Anytime:** Use **File → Export Workspace Backup (`.json`)** or **Export Selected…** to export your notes, todos, snippets, and encrypted Key Vault blobs into a portable backup file.
