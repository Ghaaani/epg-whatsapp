# Project context

## Why this tool exists

The internship placement team in Fès contacts organizations across practical training fields. Operators need to know which organization they are reviewing, what trade the request concerns, how the contact should appear in WhatsApp and whether a reply has already been recorded. The dashboard keeps those decisions together on a single workstation.

The original workflow evolved from a 59-entry directory into a trade-focused tool. V10 retained 112 entries from V9.1 and added 91. It set aside 67 entries outside the selected scope. Archiving a row in the source package did not delete a WhatsApp contact.

## Decisions the application preserves

- **One recipient at a time.** A dashboard click can open a draft. The operator checks the recipient and sends it manually in WhatsApp.
- **Three interface languages.** Arabic is the initial interface language. English and French change the interface while the proposed message remains Arabic. The school name stays in French.
- **Stable numeric IDs.** Status, notes and drafts follow each ID. Existing IDs and V2 aliases survive a directory update. A retired ID must not be assigned to another organization.
- **Respect existing names.** The V2 label identifies an alias the tool may maintain. It is independent of the software version. A contact already saved under an ordinary name stays under that name.
- **Local operation.** The dashboard keeps follow-up in local browser storage. The operator can export a portable backup. A successful chat opening, a saved contact and a sent message are separate events.

## Historical V10 scope

The source directory covered practical work in installation, maintenance, fabrication and field operations. These are aggregate counts from that snapshot. They describe directory entries, not verified placement offers.

| Training field | Active | Mobile | Added in V10 |
| --- | ---: | ---: | ---: |
| Réparation des téléphones | 14 | 13 | 3 |
| Mécanique automobile | 21 | 17 | 7 |
| Diagnostic automobile | 13 | 13 | 2 |
| Froid et climatisation | 20 | 10 | 4 |
| Électricité de bâtiment | 22 | 12 | 6 |
| Stylisme – Modélisme | 44 | 29 | 19 |
| Pâtisserie et boulangerie | 25 | 9 | 6 |
| Plomberie | 10 | 4 | 10 |
| Génie électrique | 8 | 5 | 8 |
| Génie industriel | 12 | 6 | 12 |
| Énergies renouvelables | 5 | 5 | 5 |
| Conducteur de travaux publics | 9 | 3 | 9 |
| **Total** | **203** | **126** | **91** |

The remaining 77 numbers were classified as landlines. The public edition contains fictional examples and aggregate counts. The original address book, archived records, source spreadsheet, contact-specific drafts and outreach history stay with their operators.

## Finding the right follow-up

A coordinator looking for a placement can narrow the list to one trade, then select **Positive response** to see who is interested. **Negative response** and **Phone call** have their own filters. A blank list hides the previous contact's editor. With results, the panel stays on the chosen contact when possible and otherwise shows the first match. Recheck the name before acting. Save changes to follow-up notes before moving to another contact.

The search compares normalized copies of the text. For example, `mecanique` finds **Mécanique automobile**. A phone query may use Arabic or Latin digits and include spaces or dashes. **Clear filters** restores the full list without touching saved work. The CSV export still covers the whole directory.

[Kelune CRM](https://github.com/devitemsllc/kelune-crm) and [crm-cli](https://github.com/jdanielnd/crm-cli) were useful references for grouping contacts and finding prior interactions. Here the team can use the existing sector and response fields directly, without introducing new tags or a shared service.
