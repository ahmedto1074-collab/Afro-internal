// ============================================================
// AFRO TRIP EXPRESS — Local Environment Loader
// File: env.js
//
// This file exposes .env variables to the browser for LOCAL DEV.
// On Vercel (production), environment variables are injected
// server-side and this file is NOT needed.
//
// ⚠️  This file IS committed to git (it contains no secrets).
//     The actual secrets live in .env (which is git-ignored).
//
// To use locally:
//   1. Copy .env.example → .env
//   2. Fill in your Firebase keys
//   3. Open index.html in browser — env.js loads automatically
// ============================================================

window.ENV = {
  FIREBASE_API_KEY:      '',   // ← paste your key here for local dev only
  FIREBASE_AUTH_DOMAIN:  '',   // ← e.g. afrotrip-express.firebaseapp.com
  FIREBASE_DATABASE_URL: '',   // ← e.g. https://afrotrip-express-default-rtdb.firebaseio.com
  FIREBASE_PROJECT_ID:   '',   // ← e.g. afrotrip-express
};

// On Vercel, the above will be empty strings.
// The system will fall back to the Firebase config
// entered manually in Settings → Firebase Cloud Backup.
