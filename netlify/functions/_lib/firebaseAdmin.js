// Coodley — firebase-admin singleton, server-side only.
//
// NEVER import this from src/ (client bundle) — the service account key
// must never reach the browser. It's only imported by netlify/functions/*.
//
// Env vars required (see .env.example): FIREBASE_PROJECT_ID,
// FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY (with literal \n — Netlify
// env vars are single-line, so the key is stored with \n escapes and
// un-escaped here).
import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

function getServiceAccount() {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKeyRaw = process.env.FIREBASE_PRIVATE_KEY;

  if (!projectId || !clientEmail || !privateKeyRaw) {
    throw new Error(
      'firebaseAdmin: missing FIREBASE_PROJECT_ID / FIREBASE_CLIENT_EMAIL / FIREBASE_PRIVATE_KEY env vars.',
    );
  }

  return {
    projectId,
    clientEmail,
    privateKey: privateKeyRaw.replace(/\\n/g, '\n'),
  };
}

let cachedApp = null;
function getApp() {
  if (cachedApp) return cachedApp;
  const existing = getApps();
  cachedApp = existing.length ? existing[0] : initializeApp({ credential: cert(getServiceAccount()) });
  return cachedApp;
}

// Lazy singletons: nothing touches env vars / firebase-admin at import time.
// A missing env var therefore surfaces as a readable JSON error from inside
// the handler (caught by guard.js) instead of crashing the whole Function
// at load time (which Netlify reports as an opaque 502).
function lazy(factory) {
  let instance = null;
  const get = () => (instance ??= factory());
  return new Proxy(
    {},
    {
      get(_t, prop) {
        const target = get();
        const value = target[prop];
        return typeof value === 'function' ? value.bind(target) : value;
      },
    },
  );
}

// NOTE: Firebase SPARK plan — Auth + Firestore ONLY. Never import
// firebase-admin/storage anywhere in this project (all images are external links).
export const adminApp = lazy(() => getApp());
export const adminAuth = lazy(() => getAuth(getApp()));
export const adminDb = lazy(() => getFirestore(getApp()));
