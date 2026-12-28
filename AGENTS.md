# AGENTS.md — WA Privacy Shield

## Project Overview
WA Privacy Shield is a 100% local Manifest V3 Chrome extension for WhatsApp Web privacy. Zero telemetry, zero external network calls.

## File Map
- `manifest.json`: Manifest V3 configuration, permissions (`storage`, `https://web.whatsapp.com/*`), content script injection.
- `popup/popup.html`: Compact popup UI with collapsible accordions (`<details>`).
- `popup/popup.css`: Dark, neutral styling (~310px width), custom accordions, tags, and toggles.
- `popup/popup.js`: Manages popup state, toggle persistence, and whitelist/blacklist tag inputs.
- `scripts/content.js`: Injected content script running DOM observers, state synchronization, and chat tagging.
- `styles/privacy.css`: Composable CSS rules for blur filters, hover reveal, zero-gap hide stacking, and quoted reply blur.

## Core Architecture & Composable Classes
- `document.body` classes: `wa-shield-active`, `wa-blur-mode`, `wa-hide-mode`, `wa-blacklist-mode`, `wa-hover-reveal`.
- Row attributes: `data-wa-whitelisted="true|false"`, `data-wa-blacklisted="true|false"`.
- **Precedence Rule**: Whitelist wins over Blacklist if a contact/group matches both lists.

## Key Implementation Details
- **Case-Insensitive Substring Matching**: `.trim().toLowerCase()` and `.includes()` against sidebar title elements (`span[title][dir="auto"], span[title]`).
- **Hide Mode Stack Top**: Overrides WhatsApp Web's virtual list positioning (`position: static !important; transform: none !important;`) under `body.wa-hide-mode` to stack whitelisted chats at the top with zero gaps.
- **Quoted Reply Blur Fix**: Targets `[data-testid="quoted-message"]` and `div[class*="quoted"]` in `styles/privacy.css` to blur quoted reply boxes alongside main message text.
- **Live Syncing**: Listens to `chrome.storage.onChanged` and observes DOM mutations (`MutationObserver` + 1s periodic scan) for instant updates without page reloads.

## Guardrails
- Keep popup width compact (`~310px`) with clean accordions.
- Keep permissions minimal (`storage` + WhatsApp Web host permission only).
- Ensure `manifest.json` remains valid JSON.
