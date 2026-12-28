// POST /.netlify/functions/delete-account
// Self-service only — a user can delete their OWN account, nothing else.
// Deletes the Firebase Auth user + every Firestore doc that references
// their uid (users, progress, bookmarks, notes, cloud tracker data), in one server-side
// operation so there's no partial-failure state a client-only flow could
// leave behind.
import { FieldPath } from 'firebase-admin/firestore';
import { adminAuth, adminDb } from './_lib/firebaseAdmin.js';
import { requireUser, AuthError } from './_lib/auth.js';
import { commitInChunks } from './_lib/batch.js';
import { methodNotAllowed, ok, serverError, unauthorized } from './_lib/response.js';
import { guard } from './_lib/guard.js';

async function collectOwnDocs(collectionName, uid) {
  const snap = await adminDb.collection(collectionName).where('uid', '==', uid).get();
  return snap.docs.map((d) => d.ref);
}

async function handlerImpl(event) {
  if (event.httpMethod !== 'POST') return methodNotAllowed(event, ['POST']);

  let user;
  try {
    user = await requireUser(event);
  } catch (err) {
    if (err instanceof AuthError) return unauthorized(event, err.message);
    throw err;
  }

  try {
    const [progressRefs, bookmarkRefs, noteRefs] = await Promise.all([
      collectOwnDocs('progress', user.uid),
      collectOwnDocs('bookmarks', user.uid),
      collectOwnDocs('notes', user.uid),
    ]);

    // Community projects, ebook library, daily usage counters and messages sent by this user.
    const inbox = adminDb.collection('inbox');
    const queries = [
      adminDb.collection('projects').where('uid', '==', user.uid),
      adminDb.collection('ebookPurchases').where('uid', '==', user.uid),
      adminDb.collection('certificates').where('uid', '==', user.uid),
      adminDb.collection('certificateOwners').where('uid', '==', user.uid),
      adminDb.collection('usage')
        .where(FieldPath.documentId(), '>=', `${user.uid}_`)
        .where(FieldPath.documentId(), '<', `${user.uid}_\uf8ff`),
      inbox.where('byUid', '==', user.uid),
    ];
    // Contact messages carry only an email, so match it only when that email is verified.
    if (user.email && (await adminAuth.getUser(user.uid)).emailVerified) {
      queries.push(inbox.where('email', '==', user.email));
    }
    const extraRefs = (await Promise.all(queries.map((q) => q.get()))).flatMap((s) => s.docs.map((d) => d.ref));

    const ops = [
      ...progressRefs.map((ref) => ({ ref, op: 'delete' })),
      ...bookmarkRefs.map((ref) => ({ ref, op: 'delete' })),
      ...noteRefs.map((ref) => ({ ref, op: 'delete' })),
      ...extraRefs.map((ref) => ({ ref, op: 'delete' })),
      { ref: adminDb.collection('enrollments').doc(user.uid), op: 'delete' },
      { ref: adminDb.collection('trackerData').doc(user.uid), op: 'delete' }, // Orbit-plan tracker copy
      { ref: adminDb.collection('pathSync').doc(user.uid), op: 'delete' }, // My Path cloud copy
      { ref: adminDb.collection('users').doc(user.uid), op: 'delete' },
    ];
    await commitInChunks(ops);

    // Removes any subcollections left under the user document.
    await adminDb.recursiveDelete(adminDb.collection('users').doc(user.uid));

    await adminAuth.deleteUser(user.uid);

    // Logged under a fixed system key, not the now-deleted uid, since
    // auditLog's whole point is an immutable record — including entries
    // for accounts that no longer exist.
    await adminDb.collection('auditLog').add({
      type: 'delete-account',
      deletedUid: user.uid,
      at: new Date().toISOString(),
    });

    return ok({ deleted: true }, event);
  } catch (err) {
    console.error('delete-account.js error:', err);
    return serverError(event);
  }
}

export const handler = guard(handlerImpl, 'delete-account');
