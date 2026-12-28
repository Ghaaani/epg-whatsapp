# Operator guide

## Start with a single company

Choose Arabic, English or French in the header. Search by trade, company, alias, address or telephone number. Filter by mobile or landline when appropriate. A landline can require a call. The squares at the top show every company at once: each one fills with its status and fades when a filter leaves it out.

Select the company name to see its proposed V2 alias and Arabic request. Review the trade and recipient. Edits to the draft are saved locally. **Reset Arabic text** restores that company’s initial draft, and **Undo** brings your version back. On a phone the list comes first and each company opens on its own screen.

In the private copy, **Save & Send** opens one prepared WhatsApp Web conversation. A successful window opening records the link as opened. If Chrome blocks the window, allow a popup for this local application and try again. The dashboard cannot confirm a delivery.

1. Compare the displayed number with the intended company.
2. If you use the optional extension, inspect the name and its status banner.
3. Read the draft in the conversation. Only press **Send** if the recipient and message are correct.
4. Return to the dashboard, select the appropriate status and click **Save follow-up**, or **Save and next** to open the following company. A note you have not saved stays in place when you switch companies or filters, marked **Not saved yet**, but it is lost if you close the page.

## Understand the counters

| Status stored by the dashboard | When to choose it |
| --- | --- |
| À contacter | The record is ready for initial review. |
| Lien ouvert | A chat window was opened. Sending is unconfirmed. |
| Envoyé (confirmé) | You checked that the message was sent. |
| Pas de WhatsApp | A check established that this number cannot be used on WhatsApp. |
| Réponse positive | The organization replied favorably. Record the terms in the private notes. |
| Réponse négative | The organization declined. Respect any request to stop contacting it. |
| Appel effectué | A phone call was made. |

The sent counter includes confirmed sends and positive replies. The saved counter refers to the dashboard directory. Saving a dashboard entry alone does not establish that the WhatsApp contact was saved.

## Move an existing installation

1. In the old V9.1 or V10 dashboard, download a **JSON backup**. Keep the previous folder until you verify the new copy. The CSV report cannot restore drafts.
2. Run the [private builder](../README.md#use-the-original-v10-directory-privately) against your original V10 ZIP or HTML. Choose a new folder outside the repository and outside any publicly shared directory. No Python packages are required for this step.
3. Open the private copy in your usual Chrome profile. Check the count and a few familiar IDs or aliases. The original V10 source has 203 records. A fresh browser location may have no saved progress.
4. Back up any new tracking first. Choose **Restore backup**, select the old JSON and confirm replacement only after checking the file. Existing notes, directory entries and drafts will be replaced. Records outside the active set remain in the backup data and stay out of the active list.
5. Compare several names, statuses, notes and edited drafts with the old installation. Export a fresh backup.

The demo rejects operational backups. A private copy rejects demo backups. The original archive supplies the directory and message templates. Personal follow-up history must come from the old browser or its backup.

## Optional Chrome extension

In the same Chrome profile as WhatsApp Web, open `chrome://extensions`. Disable older EPG extensions before loading a new version. Enable **Developer mode**, choose **Load unpacked** and select `EPG_Chrome_Extension` inside the newly built private folder. Reload WhatsApp Web after changing versions.

The extension may save or update a name when a marked dashboard link is opened. Disable it before opening a conversation if you prefer entirely manual contact management. Use a permitted test contact first. Existing names without the separate token **V2** should be preserved. A green banner can indicate that a name was already correct, a protected name was kept, or an update was verified. Read the banner text. If it cannot verify the number, form or save, use the copy-name button and check manually.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Only 12 demo entries appear | Open the generated private copy. The public repository ships with fictional examples. |
| The builder refuses a destination | Choose a new directory outside the checkout. Existing directories are preserved. |
| No contact banner appears | Verify the profile, the private extension folder, the dashboard link and the connection to WhatsApp Web. |
| An orange warning appears | Stop and check the contact manually. WhatsApp may have changed a label or form. |
| Progress disappears after moving files | Return to the previous file and profile, export JSON and restore in the private copy. |
| The page cannot retain changes | Check browser storage permissions, exit private browsing and download a backup before closing. |
