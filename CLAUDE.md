# Freedium — Open in Freedium (Brave/Chrome Extension)

## What It Is

Manifest V3 Chrome extension for Brave. Adds a right-click context menu item, "Open in Freedium", in two places:

- **On a link** — opens the link's target via `https://freedium-mirror.cfd/<url>` in a new tab.
- **On empty page space** (i.e. you're already on the paywalled article) — replaces the current tab with the Freedium version of the page you're on, via `https://freedium-mirror.cfd/<current-page-url>`.

Useful for bypassing paywalls. As of 2026-08, Freedium's backend also handles the NYT, Washington Post, Bloomberg, Reuters, The Economist, and Financial Times — the extension itself doesn't care, it just forwards whatever URL (link or current page) you right-clicked from.

## Files

| File | Purpose |
|------|---------|
| `manifest.json` | Extension manifest (MV3) |
| `background.js` | Service worker — registers context menu on install, handles clicks (link → new tab, page → tab replace), reads the background-tab setting |
| `options.html` / `options.js` | Settings page (gear icon on `brave://extensions/`) — one checkbox, "Open links in background tab" |

## Load in Brave (unpacked)

1. `brave://extensions/` → enable Developer mode
2. "Load unpacked" → select this repo folder

No build step. No dependencies.

## Distribution

Not published to the Chrome Web Store — shared directly (zip) with a handful of people via Dropbox. Loaded as an unpacked extension per the steps above.

**On any update:** rebuild the share zip and drop it at `C:\Users\local-admin\Dropbox\Freedium\Freedium.zip` (overwrite in place — Dropbox syncs the new version out). Zip contents are end-user-only: `manifest.json`, `background.js`, `options.html`, `options.js`, plus a plain-language `README.txt`. Never include `CLAUDE.md`, `.git`, `.vs`, or `docs/` — those are dev-facing, not for friends. `SendUserFile` chat attachments alone aren't a reliable hand-off — the Dropbox folder is the actual distribution point. `freedium-mirror.cfd` is confirmed by the Freedium maintainer (ZhymabekRoman) as an official mirror, not a random third-party clone — see [Codeberg issue #54](https://codeberg.org/Freedium-cfd/web/issues/54). It exists because `freedium.cfd` had a DNS outage starting Oct 2025; the mirror isn't listed in Freedium's own README/org profile as canonical, so if it ever goes stale, check that issue tracker for the current working domain before re-pointing `background.js`.

## Key Design Decisions

- No popup or toolbar action — context menu only, keeps it minimal
- Background service worker (not popup.js) holds the listener — popup.js only runs while popup is open
- Passes `info.linkUrl` / `info.pageUrl` in full — Freedium expects the complete original URL as the path argument
- One menu item covers both contexts (`contexts: ["page", "link"]`) — they're mutually exclusive per click, so it never shows twice. Handler branches on `info.linkUrl` presence to tell them apart.
- Default is background tab for **link** clicks only (`openInBackground: true` in `chrome.storage.sync`) — right-click a few links in a row without losing your place, then jump to the opened tabs when ready. Toggleable in the extension's options page for anyone who wants the old focus-switching behavior back.
- New tab (link case) is inserted at `tab.index + 1` (right next to the tab you clicked from), not appended at the end of the tab strip — keeps multiple quick opens grouped together.
- **Page** clicks (right-click on empty space, not a link) use `chrome.tabs.update` to replace the current tab in place instead of opening a new one — the background-tab setting doesn't apply here. Rationale: if you're right-clicking the page itself, you're already looking at a paywall and want the Freedium version *now*, not queued in the background. No new permissions needed — `info.pageUrl` comes free with the click event.
