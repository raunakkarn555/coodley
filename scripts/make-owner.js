#!/usr/bin/env node
// Usage: npm run make-owner -- someone@example.com
//
// Bootstraps the FIRST owner account (roles/users can only be managed
// through the owner-only admin-users Function after that). Run this
// locally with the same FIREBASE_PROJECT_ID / FIREBASE_CLIENT_EMAIL /
// FIREBASE_PRIVATE_KEY env vars as your Netlify Functions (see
// .env.example) — never run it from client code or expose these envs to
// the browser.
import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

const email = process.argv[2];

if (!email) {
  console.error('Usage: npm run make-owner -- someone@example.com');
  process.exit(1);
}

function getServiceAccount() {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKeyRaw = process.env.FIREBASE_PRIVATE_KEY;

  if (!projectId || !clientEmail || !privateKeyRaw) {
    console.error(
      'make-owner: missing FIREBASE_PROJECT_ID / FIREBASE_CLIENT_EMAIL / FIREBASE_PRIVATE_KEY in your environment.\n' +
        'Load your .env first, e.g.: node --env-file=.env scripts/make-owner.js -- someone@example.com',
    );
    process.exit(1);
  }

  return { projectId, clientEmail, privateKey: privateKeyRaw.replace(/\\n/g, '\n') };
}

const app = getApps().length ? getApps()[0] : initializeApp({ credential: cert(getServiceAccount()) });
const auth = getAuth(app);
const db = getFirestore(app);

async function main() {
  const user = await auth.getUserByEmail(email).catch(() => null);
  if (!user) {
    console.error(`make-owner: no Firebase Auth user found for ${email}. They must sign up first.`);
    process.exit(1);
  }

  await auth.setCustomUserClaims(user.uid, { role: 'owner' });
  await db.collection('users').doc(user.uid).set({ role: 'owner', email }, { merge: true });
  await auth.revokeRefreshTokens(user.uid);

  console.log(`✔ ${email} (${user.uid}) is now an owner. They must log out and back in (or refresh) to pick it up.`);
}

main().catch((err) => {
  console.error('make-owner failed:', err);
  process.exit(1);
});
