# Handling private data

The public repository must stay usable without operational information. Keep the original ZIP, the generated private directory, extension mapping, backups, tracking CSVs, spreadsheet links, credentials and browser profiles outside this checkout.

- Use the public demo only with fictional data. A JSON backup can contain names, numbers, notes and message text. The CSV also contains contact and tracking details.
- Use the private builder only with an authorized V10 archive. The generated folder holds readable contact data. Keep it in a restricted location and never deploy it to a public site.
- The browser stores working data locally. Draft text and the selected phone number are included in the WhatsApp Web URL when you open a real conversation. Treat browsing history and screenshots as sensitive. Opening a company source follows an external link.
- The private extension can write a contact name. Disable it if you want to manage names manually. Stop when the visible identity differs or when the form is unfamiliar.
- Verify the recipient and respect refusals. Never automate message sending or use real conversations as automated test fixtures.

Before publishing, review the staged files and all commits to be pushed. The ignore rules do not protect data pasted into a tracked file. Use the [release checks](CONTRIBUTING.md) and inspect the public demo and extension mapping.

Report incidents privately to the repository maintainer with redacted reproduction steps. Do not post live contacts, draft links, QR codes or tokens in an issue. If material is exposed, restrict access, revoke any exposed credentials and review the affected history and copies.
