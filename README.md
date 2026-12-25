# Inkrail
[Open the comic reader](https://dhrmjzn.github.io/inkrail/)

Read three original four-panel stories or select your own image pages. Import accepts JPEG, PNG and WebP, sorts by filename numerically, and releases the local object URLs on close. Imported pages are not uploaded. Built-in bookmarks and progress are stored in the browser.

![Inkrail reader preview](preview.jpg)

## Controls
Choose a story and tap a panel, use the arrows, or swipe to turn pages. Escape closes the reader. Finish marks a story as read. The star saves it to the Saved shelf.

## Run locally
Open index.html directly or run `python -m http.server 8080 --bind 127.0.0.1` in this folder and visit http://127.0.0.1:8080. No dependencies or API keys. GitHub Pages publishes the root of main.

## Implementation
Native HTML dialog, CSS grid and plain JavaScript. Each numbered image is a 2×2 comic sheet. CSS background positioning selects a panel. The stories array in app.js provides the captions and metadata. No analytics or external scripts.

## Verification
Check title and genre filtering, bookmark toggling, resume after reload, completing each story, narrow-screen layout and importing numbered pages. Local images are session-only. Archives and PDFs are not supported.

## Credits
Created with OpenAI Codex and AI-generated original artwork. Codex produced the implementation, stories and tests at the account owner's request.
