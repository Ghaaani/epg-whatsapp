# EPG WhatsApp · Métiers Fès

A local dashboard for the **École Polytechnique des Génies (EPG)** team to prepare internship requests, review one company at a time and track responses. The interface supports العربية, Français and English. The outgoing draft stays in Arabic when you change languages.

**[Try the demo online](https://ghaaani.github.io/epg-whatsapp/)** · [User guide](docs/USER_GUIDE.md) · [Guide en français](docs/GUIDE_FR.md) · [Project context](docs/CONTEXT.md) · [Version history](CHANGELOG.md)

**Built with** HTML, CSS and JavaScript for the dashboard, a Chrome extension (Manifest V3) for the contact names, and Python for the private builder with nothing to install. The page uses `localStorage`, Clipboard, Web Audio and CSV and JSON files, and works in Arabic, French and English with right-to-left layout. Playwright tests run in GitHub Actions.

## Run the public demo

The demo opens in the browser at [ghaaani.github.io/epg-whatsapp](https://ghaaani.github.io/epg-whatsapp/) with fictional data. To run it from your own copy instead:

1. Download the repository ZIP and extract the entire folder.
2. Open [index.html](index.html) in Chrome. On Windows you can also double-click [OUVRIR_EPG_V10.cmd](OUVRIR_EPG_V10.cmd).
3. Choose a language. Search for `mecanique`, clear filters, select **Plomberie** and review the Arabic draft and add a fictional note.
4. Choose a status, then **Save follow-up** or **Save and next** to go on with the following company. Reload the page and check the saved note. Try a CSV report and a JSON backup.

The demo includes 12 fictional entries, one per trade. It works locally without a server, account or package installation. The preview button stays on the page. The public extension contains an empty directory.

## Use the original V10 directory privately

Operators who already have the original V10 ZIP or standalone HTML can rebuild the working application in a **separate private folder**. Use Python 3.10 or newer. In PowerShell, from the extracted repository, adjust the input path to match your file.

```powershell
py -3 tools/build_private.py "$HOME\Downloads\EPG_WhatsApp_V10_Metiers_Fes.zip" "$HOME\EPG-WhatsApp-Private"
```

Open the new folder’s `index.html`. Follow the [migration steps](docs/USER_GUIDE.md#move-an-existing-installation) to restore your previous tracking backup and load the optional extension. Keep the working directory, input archive and backups private.

| Action | Public demo | Private working copy |
| --- | --- | --- |
| Find a company and edit an Arabic draft | Fictional examples | Imported directory |
| Save notes, export CSV, back up JSON | Separate demo storage | Local operational history |
| Open a prepared WhatsApp Web chat | Disabled | One selected contact per click |
| Save a suggested contact name | Disabled | Optional Chrome extension |
| Send the message | Disabled | The operator presses **Send** in WhatsApp |

## What’s included

- [Dashboard](app.js), [presentation](styles.css) and [sample directory](directory.js)
- One square per company that fills with its status, and the message shown as the bubble the company would receive
- The [Cairo typeface](fonts/LICENSE.txt), included so the page looks the same offline
- [Chrome extension](EPG_Chrome_Extension/manifest.json) with protection for existing names without a standalone V2 marker
- [Private builder](tools/build_private.py) that reads data from a V10 archive without running its embedded code
- [Architecture and storage](docs/ARCHITECTURE.md), [test instructions](CONTRIBUTING.md) and [privacy guidance](SECURITY.md)

The extension is experimental. The test suite uses simulated pages. Check the actual name, phone number and draft in WhatsApp Web before sending. A listed telephone number does not establish WhatsApp availability or willingness to accept interns.

## License

The code is released under the [MIT License](LICENSE). The EPG name belongs to the school and is not covered by the license.
