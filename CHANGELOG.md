# Changelog

## 1.6.5 - 2026-12-08

- Fix the top of the iOS 27 Home Screen app still looking blurred by giving the top strip a minimum height regardless of the status bar setting.

## 1.6.4 - 2026-12-08

- Stop the status bar area from blurring in the iOS Home Screen app by keeping a fixed strip at the very top that matches the top bar color.
- Use one top bar color for the page background, browser theme color, and app manifest in light and dark mode, including focused reading.
- Load less JavaScript on first open and use a lighter code highlighting engine, shrinking the offline cache by about 600 KB with the same highlighting results.
- Raise the contrast of secondary text and give the file list a correct accessible label.
- Remove unused internal helpers.

## 1.6.3 - 2026-09-02

- Sandbox the HTML preview so an imported document can no longer reach the workspace database or app storage.
- Confirm before restoring a backup, because it replaces every file and folder and cannot be undone.
- Recover files a damaged backup would have hidden by returning unreachable items to the workspace root.
- Open an imported document right away instead of leaving the workspace on the file list.
- Remove unused workspace helpers and share one selection path between the file tree and the document view.

## 1.6.2 - 2026-07-18

- Move release history out of the installed app and open the language-specific GitHub changelog in an external browser.
- Keep the in-app new-release badge while making the English and Korean changelogs the canonical release records.
- Remove obsolete internal planning and verification artifacts from the public repository.

## 1.6.1 - 2026-07-18

- Confirm selected-item and full-workspace deletion before removing local data.
- Keep deleted items available to Undo for five seconds.
- Increase the pinned section background and divider contrast.

## 1.6.0 - 2026-07-18

- Pin Markdown files as shortcuts without moving their workspace location.
- Create named Markdown files and folders with validation and automatic `.md` completion.
- Drag files to folders or the workspace root with destination feedback and success-only confirmation.
- Use focused reading for Markdown and HTML previews, with desktop and mobile exit controls.
- Restore deleted items for five seconds and preserve pinned metadata in workspace backups.
- Use the localized quick guide, responsive sidebar controls, and compact toolbar overflow.
- Clear every local workspace file and folder from Settings after an explicit confirmation, with a five-second Undo window.
- Release obsolete HTML iframes, Mermaid SVGs, search state, and asynchronous rendering work when switching documents.
- Share one Mermaid theme observer across diagrams while keeping renderer and service-worker caches available offline.

## 1.5.0 - 2026-07-05

- Search within Markdown documents with match navigation.
- Use preview zoom, reading progress, and more reliable HTML preview navigation.
- Refine the document toolbar and preview surface for a calmer reading workspace.

## 1.2.0 - 2026-07-04

- Remember each document's last reading position locally.
- Improve Markdown and HTML preview scrolling and mobile gestures.

## 1.0.0 - 2026-07-03

- Create and edit Markdown files in a browser-local workspace.
- Preview read-only HTML files and render Markdown with tables, callouts, code, and Mermaid.
- Use themes, language settings, and workspace backup import/export without an account.

Full release: https://github.com/jaymunsh/mding-app/releases
