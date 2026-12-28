#!/usr/bin/env node
// Runs FIRST in the build pipeline (see package.json "build" script).
//
// Fetches every PUBLISHED node, lessonBody, post, siteSettings doc, and
// redirect ONCE via firebase-admin, and writes it to .build-cache/published.json.
// Every route loader (via src/lib/build/content.js) and the postbuild
// sitemap/rss/search-index/redirects scripts all read THIS cache file
// instead of each hitting Firestore themselves — one build = one round
// trip per collection, not one per page. Firestore failing here fails
// the whole build (see PHASE 4 spec: "Firestore fail = build fail").
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const cacheDir = path.join(root, '.build-cache');
const cacheFile = path.join(cacheDir, 'published.json');

function getServiceAccount() {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKeyRaw = process.env.FIREBASE_PRIVATE_KEY;
  if (!projectId || !clientEmail || !privateKeyRaw) return null;
  return { projectId, clientEmail, privateKey: privateKeyRaw.replace(/\\n/g, '\n') };
}

async function main() {
  const sa = getServiceAccount();
  fs.mkdirSync(cacheDir, { recursive: true });

  if (!sa) {
    // No Firebase project configured yet (fresh clone, early local dev).
    // Write an EMPTY cache so the rest of the pipeline still runs and
    // produces a buildable (if content-less) site, rather than hard
    // failing before a project even exists. Once real credentials are
    // set, this path is never taken — see check-firebase.js which
    // already enforces that credentials are valid before this script
    // would matter in CI.
    console.warn('⚠ fetch-build-data: no Firebase credentials — writing an empty content cache.');
    fs.writeFileSync(
      cacheFile,
      JSON.stringify({ nodes: [], lessonBodies: {}, posts: [], ebooks: [], siteSettings: {}, redirects: [], fetchedAt: new Date().toISOString() }, null, 2),
    );
    return;
  }

  const app = getApps().length ? getApps()[0] : initializeApp({ credential: cert(sa) });
  const db = getFirestore(app);

  const [nodesSnap, postsSnap, ebooksSnap, settingsSnap, redirectsSnap] = await Promise.all([
    db.collection('nodes').where('status', '==', 'published').get(),
    db.collection('posts').where('status', '==', 'published').get(),
    db.collection('ebooks').where('status', '==', 'published').get(),
    db.collection('siteSettings').get(),
    db.collection('redirects').get(),
  ]);

  const nodes = nodesSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

  // Lesson bodies: only fetch for published lesson-type nodes (not every
  // lessonBodies doc in the collection, which may include drafts).
  const lessonIds = nodes.filter((n) => n.nodeType === 'lesson').map((n) => n.id);
  const lessonBodies = {};
  await Promise.all(
    lessonIds.map(async (id) => {
      const snap = await db.collection('lessonBodies').doc(id).get();
      if (snap.exists) lessonBodies[id] = snap.data();
    }),
  );

  const posts = postsSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
  // Public ebook fields only — the download link is in ebookFiles, which is never fetched here.
  const ebooks = ebooksSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

  const siteSettings = {};
  settingsSnap.docs.forEach((d) => {
    siteSettings[d.id] = d.data();
  });

  const redirects = redirectsSnap.docs.map((d) => ({ from: d.id.replace(/~/g, '/'), ...d.data() }));

  const payload = { nodes, lessonBodies, posts, ebooks, siteSettings, redirects, fetchedAt: new Date().toISOString() };
  fs.writeFileSync(cacheFile, JSON.stringify(payload));

  console.log(
    `✔ fetch-build-data: cached ${nodes.length} published nodes (${lessonIds.length} lesson bodies), ${posts.length} published posts, ${ebooks.length} published ebooks, ${redirects.length} redirects.`,
  );
}

main().catch((err) => {
  console.error('✗ fetch-build-data failed:', err);
  process.exit(1); // Firestore fail = build fail (per spec)
});
