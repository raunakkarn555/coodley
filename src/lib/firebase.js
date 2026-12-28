// Coodley — Firebase client init.
//
// HARD CONSTRAINT (Spark plan): Auth + Firestore only. Never import
// `firebase/storage` anywhere in this project — Phase 1-6A design has no
// upload feature; all images are external links (see
// src/config/imageHosts.js + src/components/content/SmartImage.jsx).
import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// vite-react-ssg prerenders every route in Node (no `window`, no real
// browser) — the Firebase client SDK has no reason to run there, and
// `getAuth()` actively throws if VITE_FIREBASE_API_KEY isn't a
// plausible-looking key (which it won't be during local Phase 1-2 dev,
// or in this build sandbox, before a real Firebase project exists). So:
// only touch the SDK in the browser. AuthContext checks for `auth` being
// null and simply stays logged-out during SSR, which is correct — there
// is no user during prerender anyway.
const isBrowser = typeof window !== 'undefined';

function getFirebaseApp() {
  if (getApps().length) return getApps()[0];

  if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
    console.warn(
      'firebase.js: VITE_FIREBASE_* env vars are not set. Copy .env.example to .env and fill in your ' +
        'Firebase web app config (Firebase console → Project settings → Your apps).',
    );
  }
  return initializeApp(firebaseConfig);
}

export const firebaseApp = isBrowser ? getFirebaseApp() : null;
export const auth = isBrowser && firebaseConfig.apiKey ? getAuth(firebaseApp) : null;
export const db = isBrowser && firebaseConfig.apiKey ? getFirestore(firebaseApp) : null;
