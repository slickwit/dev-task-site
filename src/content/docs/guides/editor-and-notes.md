---
title: Editor & Notes
description: Master the rich Markdown editor, code blocks, slash commands, tags, search, and live HTML preview.
---

DevTask~ combines a rich **TipTap / ProseMirror** scratchpad with developer-focused keyboard ergonomics.

## Organizing Notes

- **Auto-Save & Smart Auto-Titling:** Every keystroke is persisted locally. Untitled notes automatically derive a clean display name from their first line so your sidebar stays readable.
- **Pinning & Resizable Sidebar:** Right-click any note (or use its action menu) to **Pin** frequently used scratchpads to the top of Explorer. Drag the sidebar edge to resize it.
- **Color-Coded `#tags` (`Ctrl+Shift+G`):** Attach lightweight tags (such as `#work`, `#api`, `#ssh`) to notes and filter your sidebar with one click.
- **Soft-Delete Trash:** Deleted notes move to **Trash / Recently Deleted** with a 30-day retention window so you can restore accidental deletions in one click.

## Code Blocks & Markdown

- **24 Syntax-Highlighted Languages:** Powered by `lowlight` / `highlight.js` with a language picker on every code block.
- **1-Click Copy & JSON Prettifier:** Hover any code block to copy its contents or format/prettify raw JSON in place.
- **Markdown Paste & Copy-as-Markdown:** Pasting Markdown automatically converts headings, lists, checklists, links, and fenced code blocks; you can also copy or export any note back out as clean `.md`.
- **Slash Commands (`/`):** Type `/` on an empty line (or use **File → New from Template**) to insert checklists, code blocks, ISO timestamps, UUID v4s, or structured developer note templates.

## Live Sandboxed HTML Preview (`Ctrl+Alt+P` / `Cmd+Alt+P`)

Need to test an HTML snippet, email template, or CSS layout?

1. Write an `html`, `css`, or `js` code block (or click the **Preview** button on an HTML block / press `Ctrl+Alt+P`).
2. DevTask~ opens a **Split Preview Pane** rendering your markup live inside a strictly sandboxed `<iframe>`.
3. Switch between **Full**, **Tablet**, and **Mobile** viewport presets, and toggle sandboxed JavaScript execution on or off per preview.

## Quick Search & In-Note Find/Replace

- **Global Search (`Ctrl+K` / `Cmd+K`):** Searches note titles, plain text, code blocks, and saved snippets instantly.
- **In-Note Find & Replace (`Ctrl+F` / `Ctrl+H`):** Floating search bar with live match highlights, match counter, case-sensitivity toggle, **Replace**, and **Replace All**.
