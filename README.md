# WA Privacy Shield

A lightweight, privacy-focused Chrome extension (Manifest V3) for WhatsApp Web. Instantly blur sensitive messages, media, and contacts, hide non-whitelisted chats, and manage privacy filters with 100% local storage.

## Features

- **Master Shield Toggle**: Instantly enable or disable all privacy filters with a single switch or shortcut (`Alt+Shift+H`).
- **Blur Mode**: Blurs messages, previews, contact names, profile pictures, media, and stickers (`blur(8px)`).
- **Hide Mode (Whitelist Only)**: Completely hides non-whitelisted chat rows from the sidebar and stacks whitelisted chats at the top with zero gaps.
- **Blacklist Mode**: Automatically hides or blurs blacklisted contacts and groups.
- **Hover to Reveal**: Temporarily unblurs blurred elements when hovered over with the mouse.
- **Full Quoted Reply Blur**: Blurs quoted reply message boxes and preview cards inside active chats.
- **Case-Insensitive Substring Matching**: Flexible whitelist and blacklist filtering (e.g. matching "Mom" or "family" anywhere in a contact/group name).
- **100% Local Privacy**: Zero telemetry, zero external network requests. All data stays in your browser via `chrome.storage.local`.

---

## Installation (Load Unpacked)

1. **Clone or Download** this repository to your local machine.
2. Open Google Chrome (or any Chromium-based browser) and navigate to `chrome://extensions/`.
3. Enable **Developer mode** using the toggle switch in the top-right corner.
4. Click **Load unpacked** in the top-left corner and select the `wa-privacy-shield` folder.

---

## Usage

Click the WA Privacy Shield extension icon in your browser toolbar to open the popup menu. Configure your preferred modes, manage your Whitelist and Blacklist, and toggle specific blur targets on the fly.
