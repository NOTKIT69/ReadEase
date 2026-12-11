# ReadEase – Dyslexia Reading Assistant

ReadEase is a lightweight Chrome extension that lets readers personalize the appearance of text on webpages. A floating **Aa** button opens a small control panel with reading preferences.

> **Accessibility note:** Dyslexia affects people differently. ReadEase is a customizable reading aid, not a medical device, diagnostic tool, or treatment. There is no single font, color, or spacing setting that works for everyone. Encourage readers to experiment and use the settings that feel most comfortable.

## Features

- Floating **Aa** launcher on webpages.
- Adjustable text size (14–36 px).
- Adjustable line height, letter spacing, and word spacing.
- Font choices: Arial, Verdana, Tahoma, Georgia, and OpenDyslexic (when installed locally).
- Warm, cream, and white page themes.
- Optional reading focus guide.
- Reset to default settings.
- Preferences saved with Chrome Sync storage.
- Settings panel isolated in a Shadow DOM to reduce conflicts with website styles.

## Install from source (Chrome)

1. Download this repository as a ZIP and extract it, or clone it with Git.
2. Open Google Chrome and visit `chrome://extensions`.
3. Turn on **Developer mode**.
4. Click **Load unpacked**.
5. Select the repository folder containing `manifest.json`.
6. Open an article or webpage and refresh it if it was already open.
7. Click the floating **Aa** button near the bottom-right corner.

To update after changing the source, return to `chrome://extensions`, click the extension's **Reload** button, and refresh the webpage.

## Use ReadEase

1. Click **Aa** to open the settings panel.
2. Adjust text size and spacing sliders.
3. Choose a reading font.
4. Choose Warm, Cream, or White for the page theme.
5. Optionally enable the reading focus guide.
6. Click **Done** to close the panel. Use **Reset** to restore defaults.

## Project structure

```text
ReadEase/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   ├── workflows/
│   └── PULL_REQUEST_TEMPLATE.md
├── assets/
│   └── screenshots/
├── docs/
│   ├── DEVELOPMENT.md
│   └── PRIVACY.md
├── content.js
├── manifest.json
├── .gitignore
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
├── PRIVACY.md
├── README.md
└── SECURITY.md
```

## Privacy

ReadEase does not intentionally collect analytics, account information, or page content, and it does not send webpage text to a server. It uses Chrome's `storage` permission to save the user's preferences through `chrome.storage.sync`. The extension requests access to all websites so its reading controls can run on webpages. See [PRIVACY.md](PRIVACY.md).

## Compatibility and known limitations

- Built for Chromium-based browsers that support Manifest V3. Chrome is the primary target.
- The OpenDyslexic option uses a locally installed font; ReadEase does not bundle or download it.
- Browser-protected pages (such as `chrome://` pages), Chrome Web Store pages, some PDF viewers, and pages where extensions are restricted cannot be modified.
- Some sites use complex layouts, embedded documents, canvas-rendered text, closed Shadow DOMs, or highly specific styles. Their content may not respond fully to the reading controls.
- A selected page theme may not recolor every element on every website. Website-specific styles can override or visually conflict with broad page styling.
- The focus guide follows the mouse pointer; it is not a full keyboard or screen-reader reading tracker.

## Development

No build step or package installation is required. Edit `content.js` and `manifest.json`, then reload the extension in `chrome://extensions` and refresh the test page. See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).

## Contributing

Bug reports, accessibility feedback, and code contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request.

## License

Released under the MIT License. See [LICENSE](LICENSE).
