# DevTask~ Official Website & Docs (`dev-task-site`)

Official open-source marketing website, OS-detected installer downloads, GitHub community stats, user guides, and contributing documentation for [**DevTask~**](https://github.com/slickwit/dev-task) — built with **Astro**, **Starlight**, and **Tailwind CSS v4**.

## What's Inside

- **`src/pages/index.astro`** — Custom open-source landing page with OS-detected download CTA (`.exe` / `.msi` / `.dmg`), desktop preview frame, feature showcase, live GitHub stars/forks/release hydration, and contributors wall.
- **`src/lib/github.ts`** — Build-time GitHub REST API fetcher (`slickwit/dev-task`) with deterministic offline/rate-limit fallbacks.
- **`src/content/docs/`** — Searchable **Starlight** documentation:
  - **User Guide:** Getting Started, Editor & Notes, Key Vault & Encryption, Developer Tools & Voice, Shortcuts & Themes
  - **Contributing:** Development Setup, Architecture & IPC
  - **Releases:** Changelog & Downloads

## Local Development

Requires **Node.js 26+ (LTS)** and **pnpm 12+**:

```bash
pnpm install
pnpm dev
```

Build the production static site + Pagefind search index (deployed on Vercel):

```bash
pnpm build
pnpm preview
```
