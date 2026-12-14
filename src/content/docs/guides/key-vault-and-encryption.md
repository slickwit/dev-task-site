---
title: Key Vault & Encryption
description: How DevTask~ protects locked notes, .pem keys, SSH keys, and recovery files with Rust Argon2id + AES-256-GCM.
---

Developers constantly juggle sensitive artifacts — `.pem` certificates, SSH keys, `.env` files, cloud recovery codes, and production tokens — that shouldn't sit around in plaintext folders on disk.

DevTask~ includes **two layers** of native Rust encryption powered by **Argon2id** key derivation and **AES-256-GCM** authenticated encryption.

## 1. Encrypted / Locked Notes (`Ctrl+Shift+L`)

Press `Ctrl+Shift+L` (or right-click a note → **Encrypt / Lock Note**) to set a password on any note:

- Note content is encrypted in Rust using a fresh 128-bit random salt (`OsRng`), Argon2id (`19 MiB`, 2 iterations), and a 96-bit AES-256-GCM nonce.
- Only ciphertext (`devtask-enc:v2:...`) is written to local storage and JSON backups.
- Locked notes stay excluded from plaintext search and Markdown exports until unlocked in the current session.

## 2. Dedicated Key Vault Window

Open **Key Vault** from the **Sidebar footer**, **Tools → Key Vault (Encrypted Files)**, or `Ctrl+K` → **Open Key Vault**.

### Unlock Modes

When initializing your Key Vault (or later via the vault's lock-mode settings), you can choose between:

- **Machine Lock (Default on Windows):** Generates a 256-bit random master key stored in your OS Credential Store (`keyring`) and gates access behind **Windows Hello / PIN / Windows lock verification**.
- **Custom Vault Password:** Derives the encryption key directly from your password via Argon2id — ideal if you plan to export backups and restore your Key Vault on another computer.

:::tip[Switching Lock Modes]
You can switch between **Machine Lock** and **Custom Password** anytime while unlocked — DevTask~ automatically re-encrypts every vault blob with fresh cryptographic material.
:::

### Adding Files & Entire Folders

Once unlocked, you can:
- **Drag & drop files or entire folders** directly from Explorer/Finder into the Key Vault window (nested folder hierarchies are preserved automatically).
- Use **Add Files**, **Import Folder**, or **New Folder** to organize keys by project or environment (`SSH`, `AWS PEM`, `Recovery`, etc.).

Every imported file is stored on disk as an opaque `.dtvault` (`DTVAULT1`) encrypted binary blob under your app data directory.

### Masked Preview & Temporary "Open Location"

- **Password-Gated Reveal:** Text-based keys (`.pem`, `.pub`, `.env`, recovery codes) appear masked (`••••••`) by default. Clicking **Reveal** prompts for password / Machine Lock verification before showing or allowing **Copy**.
- **Open Location (Auto-Wiped Session Folder):** Because operating systems cannot browse inside AES-256-GCM blobs directly, clicking **Open Location** verifies your password/Machine Lock, decrypts the selected file or folder into a temporary session folder, and opens it in Explorer/Finder. Clicking **Lock** (or quitting DevTask~) **automatically wipes** the temporary decrypted folder from disk.

### Encrypted Backups

In **File → Export Selected…** (and **Export Workspace Backup**), enable **Include Encrypted Key Vault** to bundle your `.dtvault` encrypted blobs and folder index into your `.json` workspace backup without ever exposing plaintext secrets.
