# Development Guide

## Requirements

- Google Chrome or another Chromium browser with Manifest V3 support.
- A text editor.
- Node.js is optional and only needed for the basic syntax/manifest checks below.

## Load the extension

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Choose **Load unpacked** and select the project root.
4. Visit a normal article page and click the floating **Aa** control.

## Make and test changes

- Main UI and behavior: `content.js`.
- Extension metadata and permissions: `manifest.json`.
- After editing, click **Reload** on the extension card and refresh the webpage.
- Test the controls on multiple websites with different layouts.
- Test keyboard operation, visible focus, text resizing, and all theme choices.
- Check the DevTools console for errors.

## Optional local checks

```bash
node --check content.js
python -m json.tool manifest.json
```

These checks validate JavaScript syntax and JSON formatting; they do not replace browser testing.

## Release checklist

- [ ] Update `version` in `manifest.json`.
- [ ] Update `CHANGELOG.md`.
- [ ] Verify the permissions are still necessary.
- [ ] Run the optional local checks.
- [ ] Test installation from a clean extracted folder.
- [ ] Test on several ordinary webpages.
- [ ] Review the privacy policy for accuracy.
