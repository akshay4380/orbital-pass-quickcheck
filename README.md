# Orbital Pass QuickCheck

A lightweight Manifest V3 Chrome extension for mission operations and orbital research workflows. It lets you save NORAD catalog IDs, open CelesTrak GP/TLE records in one click, and bookmark active telemetry or documentation tabs locally without external servers or tracking.

## Features
- **One-Click TLE Lookups:** Save numeric NORAD catalog IDs (preloaded with `25544` for the ISS) and jump directly to their latest CelesTrak Two-Line Element (TLE) records.
- **Active-Tab Bookmarking:** Capture the current browser tab URL and title into a local quick-access list (capped at the 12 most recent entries to keep the popup uncluttered).
- **Local-First & Zero Backend:** Uses `chrome.storage.local` with minimal Manifest V3 permissions (`storage`, `activeTab`). No data leaves your browser.
- **Input Validation:** Restricts NORAD ID entries to numeric strings to prevent malformed CelesTrak queries.

## File Structure
```text
orbital-pass-quickcheck/
├── manifest.json   # Manifest V3 config, permissions, and popup entrypoint
├── popup.html      # Toolbar popup markup
├── popup.css       # Dark-mode aerospace utility styling
├── popup.js        # Local storage CRUD, validation, and active-tab capture
└── README.md       # Project documentation
