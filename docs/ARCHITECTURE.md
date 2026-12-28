# Architecture and data model

The dashboard is a static application. Open `index.html` directly with its companion files. The optional extension is a separate Chrome Manifest V3 content script. The dashboard and extension share a generated phone-to-alias mapping through the private build process. They have no shared backend.

```mermaid
flowchart TD
    A[Trusted V10 ZIP or HTML] --> B[Read JSON and validate records]
    B --> C[Private dashboard directory]
    B --> D[Private extension lookup]
    E[Fictional examples] --> F[Public demo]
    C --> G[Dashboard]
    G --> H[Local tracking and drafts]
    H --> I[CSV report or JSON backup]
    G --> J[Open one marked WhatsApp link]
    D --> K[Check visible contact details]
    J --> K
    K --> L{Eligible name and matching number?}
    L -->|Yes| M[Attempt name save]
    L -->|No| N[Preserve contact or warn]
    J --> O[Operator reviews and sends]
```

## Components

| File | Responsibility |
| --- | --- |
| [index.html](../index.html) and [styles.css](../styles.css) | Structure, language selection, filters, company list, message preview and narrow-screen layout. |
| [fonts](../fonts) | The Cairo typeface for Arabic and Latin text, copied into a private build. |
| [directory.js](../directory.js) | Demo entries and the mode flag. A private build generates its own copy. |
| [app.js](../app.js) | Localization, RTL text, editing, status, contact links, browser storage and exports. |
| [build_private.py](../tools/build_private.py) | Reads one JSON array without executing the supplied HTML. Validates identities and writes a new folder outside the project. |
| [contacts.js](../EPG_Chrome_Extension/contacts.js) | Empty public mapping. The builder creates a private mapping from normalized digits to aliases. |
| [contact-saver.js](../EPG_Chrome_Extension/contact-saver.js) | Checks the link marker, mapping, visible contact information and name editor before attempting a save. |

## Directory schema

Each entry has a positive integer `id`, a `sector`, organization `name`, `activity`, `address`, display `phone`, routing `digits`, Boolean `mobile`, Arabic `message`, optional HTTPS `source` and suggested `contactName`. The private builder rejects duplicate IDs, numbers and aliases, missing V2 markers, inconsistent numbers or phone types, and unsupported source URLs. The public preview uses empty routing digits.

The private links use WhatsApp Web’s send page with `phone`, `text` and `epg_save_contact=1`. The extension requires both a marked link and a known number. A visible edit action requires a V2 name in the actual form. A failed check should leave the contact for manual review. The extension does not press the message Send control.

## Persistence and compatibility

| Private browser key | Value |
| --- | --- |
| `epg-stage-fes-state-v1` | Status, UTC date and note by ID |
| `epg-stage-fes-local-directory-v4` | Locally saved name, phone, sector and recorded time by ID |
| `epg-stage-fes-ar-drafts-v4` | Edited Arabic text by ID |
| `epg-stage-fes-ui-lang-v5` | Interface language |

Demo keys use the additional prefix `epg-stage-demo-`. An export contains `version`, `demo`, `state`, `directory` and `drafts`. A legacy backup without a demo marker is treated as private. Restore validates the object shape and replaces the active tracking data after confirmation. The language stays local.

A JSON backup is not a complete source directory. Keep the trusted source archive as well. Browser storage can depend on profile and file location. Two open tabs can overwrite each other’s changes. Use one active editing tab and make separate backups before migrating.

## Known limits

There is no shared database, delivery receipt synchronization or automatic verification that a business accepts interns. Browser UI changes can interrupt contact saving. The private builder targets the original V10 data format and does not import arbitrary spreadsheets. Tests use local pages and synthetic records.
