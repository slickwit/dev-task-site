---
title: Architecture & IPC
description: Feature-sliced frontend & Rust backend organization, multi-window entrypoints, and Tauri IPC rules.
---

DevTask~ is a **multi-window Tauri v2** desktop application organized **by feature/domain** across both the TypeScript/React frontend and the Rust backend.

## Multi-Window HTML Entrypoints

Vite bundles five independent window entrypoints configured in `vite.config.ts` and `src-tauri/tauri.conf.json`:

```text
index.html                  # Main workspace window (Sidebar + Tabs + TipTap Editor)
todo/index.html             # Frameless always-on-top Todo checklist window
settings/index.html         # Dedicated frameless Settings window
vault/index.html            # Dedicated frameless encrypted Key Vault window
splashscreen/index.html     # Native startup splashscreen
```

## Frontend Feature Slices (`src/`)

```text
src/
├── windows/                # Secondary window React bootstraps (settings, todo, vault)
├── shared/                 # Domain-agnostic UI primitives (Radix/Shadcn), hooks, types & helpers
└── features/               # Vertical feature slices
    ├── notes/              # Note CRUD, tabs, pinning, #tags, trash, AES-256-GCM note crypto, backup export/import
    ├── editor/             # TipTap editor, split pane, sandboxed HTML preview, / slash commands, dev tools
    ├── vault/              # Encrypted Key Vault window (Machine Lock / Custom Password, drag-and-drop)
    ├── voice/              # Native Rust cpal + whisper-rs dictation, GGML model manager, cloud fallback
    ├── todos/              # Quick-add Todo dialog & always-on-top Todo window (.todos.dat)
    ├── snippets/           # Code Snippets Vault with {{variable:default}} interpolation (.snippets.dat)
    ├── diff/               # Offline Text & JSON Diff Tool
    ├── clipboard/          # Privacy-hardened Clipboard History Ring (50-item in-memory watcher)
    ├── settings/           # Settings window, themes (built-in & custom JSON), shortcut registry
    └── shell/              # Titlebar menubar, window controls, system tray & splashscreen lifecycle
```

### Frontend Architectural Rules

- **Isolate Tauri IPC:** Keep raw `invoke()` and `listen()` calls inside `src/features/<domain>/api/*.api.ts` (never directly inside React components) and guard browser fallbacks with `isTauri()`.
- **Domain Types:** Export shared domain schemas and interfaces from `src/features/<domain>/types/*.types.ts`.
- **Cross-Feature Imports:** `shared/` must never import from `features/`.

## Rust Backend (`src-tauri/src/`)

```text
src-tauri/src/
├── lib.rs                  # Tauri Builder assembly, plugins, managed state, window events, invoke_handler
├── models/                 # Managed state structs (AppTrayState, GlobalShortcutsState, ClipboardHistoryState, VaultSessionState, VoiceSessionState)
├── services/               # Core pure/testable Rust business logic + #[cfg(test)] unit tests
│   ├── crypto_service.rs   # Argon2id + AES-256-GCM text & DTVAULT1 binary encryption
│   ├── vault_service.rs    # Encrypted Key Vault storage, Machine Lock verification, auto-wiped sessions
│   ├── audio_capture.rs    # Lock-free ringbuf + cpal 16 kHz mono mic capture & resampling
│   ├── voice_service.rs    # VAD, sliding-window whisper-rs inference, keyring cloud fallback
│   ├── whisper_model_service.rs # Streaming GGML downloader & SHA-256 verifier
│   ├── clipboard_service.rs     # Background arboard watcher & secret classifier
│   ├── tray_service.rs          # System tray menu & global shortcut emitters
│   └── window_service.rs        # Multi-window creation, focus, toggle & quit cleanup
└── commands/               # Thin #[tauri::command] async wrappers delegating to services/
```

## Automated Releases

Pushing a version tag (`v*`) triggers `.github/workflows/release.yml`, which runs `verify-frontend` and `verify-rust` before building `.exe`, `.msi`, and universal/arch `.dmg` installers into a draft GitHub Release.
