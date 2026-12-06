# DSR OGGY — CSC & Cyber Cafe Digital Studio (v109 — Fixed Sync & .env API Setup)

## Fixes & Upgrades in v109
- **Moved Firebase API Config to `.env`**: Removed hardcoded API keys from `index.html` and `admin.html`. Added `.env`, `env-loader.js`, and `api/config.js` (supports Vercel environment variables + local `.env` loading).
- **Fixed Admin -> Index Real-Time Control Sync**: Removed stale `dsr_csc_lock_stamp_v1` polling block in `index.html` and awaited async `.env` Firebase initialization before attaching Realtime Database & Firestore listeners.
- **Complete Realtime Database + Firestore Rules**: Updated `FIREBASE-RULES.md` with both Realtime Database and Cloud Firestore rules.
