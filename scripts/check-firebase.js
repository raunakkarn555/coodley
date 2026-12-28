#!/usr/bin/env node
// Runs at build time (see package.json) to catch bad/missing Firebase
// service-account env vars early, with a clear error, instead of failing
// mysteriously later inside a Netlify Function or the Phase 4 prerender
// pipeline. Reads exactly one doc (cheap — 1 read).
import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKeyRaw = process.env.FIREBASE_PRIVATE_KEY;

if (!projectId || !clientEmail || !privateKeyRaw) {
  console.warn(
    '⚠ check-firebase: FIREBASE_PROJECT_ID / FIREBASE_CLIENT_EMAIL / FIREBASE_PRIVATE_KEY not set — ' +
      'skipping (fine for a Phase 1-2 local build with no Firebase project yet; Phase 4 onward this MUST pass).',
  );
  process.exit(0);
}

try {
  const app = getApps().length
    ? getApps()[0]
    : initializeApp({
        credential: cert({ projectId, clientEmail, privateKey: privateKeyRaw.replace(/\\n/g, '\n') }),
      });
  const db = getFirestore(app);
  await db.collection('siteSettings').doc('_check').get();
  console.log('✔ check-firebase: Firebase admin credentials are valid, Firestore reachable.');
} catch (err) {
  console.error('✗ check-firebase: could not reach Firestore with the given credentials.');
  console.error(err.message);
  process.exit(1);
}
