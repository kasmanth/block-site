# Block Site

Minimal Chrome extension (MV3) to block sites with a simple list.

## Install

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked** and select this folder.
4. Pin the extension, then click its icon to add sites (e.g. `youtube.com`).

Blocked domains and all their subdomains redirect to a local block page.
List is stored with `chrome.storage.local` and enforced by
`declarativeNetRequest` dynamic rules.
