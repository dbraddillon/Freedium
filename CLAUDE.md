# Freedium — Open in Freedium (Brave/Chrome Extension)

## What It Is

Manifest V3 Chrome extension for Brave. Adds a right-click context menu item on any link: "Open in Freedium". Opens the full link URL via `https://freedium-mirror.cfd/<url>` in a new tab — useful for bypassing Medium paywalls.

## Files

| File | Purpose |
|------|---------|
| `manifest.json` | Extension manifest (MV3) |
| `background.js` | Service worker — registers context menu on install, handles clicks |

## Load in Brave (unpacked)

1. `brave://extensions/` → enable Developer mode
2. "Load unpacked" → select this repo folder

No build step. No dependencies.

## Key Design Decisions

- No popup or toolbar action — context menu only, keeps it minimal
- Background service worker (not popup.js) holds the listener — popup.js only runs while popup is open
- Passes `info.linkUrl` in full — Freedium expects the complete original URL as the path argument
