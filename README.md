# DSR OGGY — CSC & Cyber Cafe Digital Studio (v107)

## Advanced Upgrades Added in v107
- **Expanded Smart Form Checklists + Auto-Fill Last Customer (`index.html`)**: Added Voter Form 6/7/8, Ration & Caste/Income, MSME Udyam & GST, Farmer ID (AgriStack), and Trade License checklists, plus **⚡ Auto-Fill Last Customer** from recent billing/tokens.
- **Smart Duplicate UTR & Active Token Guard + WhatsApp Share (`index.html`)**: Warns on duplicate UTR numbers or duplicate active tokens for the same mobile + service, and adds 1-click **💬 WA** share on token rows.
- **Quick Clause/Oath Snippets (`index.html`)**: Added 1-click clause insertion buttons in Agreement and Affidavit editors.
- **Plan Expiry Status, Expiry Date & 1-Click Renewal Alert (`admin.html`)**: Shows plan expiry status/date per user and adds **⏰ Remind** to send a direct renewal notification to any user.

## Purane / Saved Notices Display Hardening
- Ensured saved and past notices (`noticesHistory`) are normalized, deduplicated, backed up locally, and rendered reliably on both `admin.html` and `index.html`.
