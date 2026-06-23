// ============================================================
// AFRO TRIP EXPRESS — Agency Management System v8
// File: js/config.js
//
// Purpose: Environment config loader + Firebase init.
//   Reads from window.ENV (injected by env.js which reads .env).
//   All sensitive keys live ONLY in .env — never committed to git.
// ============================================================

/**
 * Load environment variables.
 * In production (Vercel) these come from Environment Variables.
 * In local dev they come from env.js (which reads .env).
 */
window.ATE_CONFIG = {
  firebase: {
    apiKey:      window.ENV?.FIREBASE_API_KEY      || '',
    authDomain:  window.ENV?.FIREBASE_AUTH_DOMAIN  || '',
    databaseURL: window.ENV?.FIREBASE_DATABASE_URL || '',
    projectId:   window.ENV?.FIREBASE_PROJECT_ID   || '',
  },
  app: {
    name:    'Afro Trip Express',
    version: '8.0.0',
    phone:   '+251 935 553 000',
    email:   'traveldeskafrotripexpress@gmail.com',
  },
};

// Make Firebase config available to the DB sync layer
window.__FB_CONFIG__ = window.ATE_CONFIG.firebase;

console.log('[ATE] Config loaded. Firebase URL:', window.__FB_CONFIG__.databaseURL || '(not set)');
