---
title: Developer Tools & Voice
description: Snippets Vault, Offline Diff Tool, Privacy Clipboard Ring, Text Utilities, Todo Window, and Rust Whisper Voice Dictation.
---

Beyond notes and the Key Vault, DevTask~ bundles everyday developer utilities directly offline so you never have to paste production payloads into random websites.

## Snippets Vault (`{{variables}}`)

Open **Tools → Snippets Vault** (or search snippets directly from `Ctrl+K`):

- Save reusable commands, SQL queries, SSH configs, or boilerplate code.
- Use `{{variable}}` or `{{variable:defaultValue}}` placeholders — when inserting a snippet, DevTask~ prompts you to fill in each variable live before inserting into your active note or copying to clipboard.
- Pin favorite snippets and sort automatically by most-used.

## Offline Text & JSON Diff Tool

Open **Tools → Text / JSON Diff Tool**:

- Compare two text snippets or JSON payloads side-by-side (**Split**) or inline (**Unified**).
- Enable **Format & Sort JSON Keys** to normalize key order before diffing API responses or config files.
- Highlights inline character/token-level changes completely offline.

## Developer Clipboard History Ring (`Ctrl+Shift+V`)

A lightweight background clipboard ring built for developers:

- Keeps your last **50 copied items** in memory (never written to disk).
- **Privacy-Hardened by Default:** Does not read pre-existing clipboard contents on app startup, and automatically **skips likely API keys, private keys (`BEGIN ... PRIVATE KEY`), and Bearer tokens** (configurable in Settings).
- Auto-detects **JSON** and **JWT** payloads for 1-click inspection or insertion.

## Built-in Text Utilities

Select text in any note (or open **Edit → Dev Tools** / right-click / `Ctrl+K`) to run instant transforms:

- **JWT Payload Decoder** (offline header & claims inspection)
- **Base64 Encode / Decode** & **URL Encode / Decode**
- **JSON Format (Prettify) / Minify**
- **Sort Lines / Deduplicate Lines**
- **Unix Timestamp ↔ ISO-8601 Converter** & **Insert UUID v4**

## Native Rust Whisper Voice Dictation

Click **Dictate** (or use the global voice shortcut) to transcribe thoughts hands-free:

- **100% Offline Local Engine:** Uses Rust `cpal` lock-free audio capture + `whisper-rs` (`whisper.cpp` quantized `GGML q5_1` models, with **Metal GPU** acceleration on Apple Silicon).
- **Model Manager in Settings:** Download, verify (SHA-256), switch, or delete `Tiny.en`, `Base.en`, `Small.en`, or multilingual `Base` models inside **Settings → Voice**.
- **Live Draft Previews & Meeting Mode:** Streams live draft transcriptions in the editor and commits cleanly on natural pauses, plus supports Windows WASAPI loopback for meeting notes and optional OS-keyring Groq/OpenAI cloud fallback.

## Always-on-Top Todo Window

Press `Ctrl+Shift+T` to quick-add tasks from anywhere, or open **Tools → Open Todo Window** for a compact always-on-top checklist window with live multi-window sync and a completion progress bar.
