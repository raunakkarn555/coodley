// POST /.netlify/functions/admin-users
// Owner-only. Body: { action: 'setRole'|'disable'|'enable', uid, role? }
//   - setRole:  requires `role` in ['user','editor','admin','owner']
//   - disable / enable: toggles the Firebase Auth account
// Every role/disable change revokes the target's refresh tokens, so a
// stale ID token can't keep using the old role/access for up to an hour
// — the client is expected to call getIdToken(true) on its own next
// request and will get 401 in the meantime if the old token is used.
//
// Guardrails (server-side, not just UX):
//   - an owner cannot demote or disable THEMSELVES (self-demote block)
//   - the LAST remaining owner cannot be demoted or disabled (last-owner block)
import { adminAuth, adminDb } from './_lib/firebaseAdmin.js';
import { AuthError } from './_lib/auth.js';
import { requireRole, ForbiddenError } from './_lib/requireRole.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import {
  badRequest,
  forbidden,
  methodNotAllowed,
  ok,
  serverError,
  unauthorized,
  unprocessable,
} from './_lib/response.js';
import { guard } from './_lib/guard.js';

const ROLES = ['user', 'editor', 'admin', 'owner'];

const schema = z.object({
  action: z.enum(['list', 'setRole', 'disable', 'enable']),
  uid: z.string().min(1).optional(),
  role: z.enum(ROLES).optional(),
});

async function countOwners(excludeUid) {
  const snap = await adminDb.collection('users').where('role', '==', 'owner').get();
  return snap.docs.filter((d) => d.id !== excludeUid).length;
}

async function handlerImpl(event) {
  if (event.httpMethod !== 'POST') return methodNotAllowed(event, ['POST']);

  let caller;
  try {
    caller = await requireRole(event, ['owner'], { exact: true });
  } catch (err) {
    if (err instanceof AuthError) return unauthorized(event, err.message);
    if (err instanceof ForbiddenError) return forbidden(event, err.message);
    throw err;
  }

  let body;
  try {
    body = parseBody(event, schema);
  } catch (err) {
    if (err instanceof ValidationError) return unprocessable(event, 'Invalid request body.', err.issues);
    throw err;
  }

  const { action, uid, role } = body;

  if (action === 'list') {
    // Source of truth = Firebase Auth (every account, even ones whose
    // users/{uid} doc was never created). Merge with Firestore profile docs
    // and backfill missing docs so the rest of the app can rely on them.
    const authUsers = [];
    let pageToken;
    do {
      const page = await adminAuth.listUsers(1000, pageToken);
      authUsers.push(...page.users);
      pageToken = page.pageToken;
    } while (pageToken && authUsers.length < 5000);

    const refs = authUsers.map((u) => adminDb.collection('users').doc(u.uid));
    const snaps = refs.length ? await adminDb.getAll(...refs) : [];
    const backfill = adminDb.batch();
    let backfillCount = 0;

    const users = authUsers.map((u, i) => {
      const data = snaps[i].exists ? snaps[i].data() : null;
      const createdAt = data?.createdAt || (u.metadata?.creationTime ? new Date(u.metadata.creationTime).toISOString() : null);
      const roleValue = u.customClaims?.role || data?.role || 'user';
      if (!data) {
        backfill.set(refs[i], {
          uid: u.uid,
          email: u.email || null,
          displayName: u.displayName || null,
          photoURL: u.photoURL || null,
          role: roleValue,
          emailVerified: !!u.emailVerified,
          createdAt,
        });
        backfillCount += 1;
      }
      return {
        uid: u.uid,
        email: u.email || data?.email || null,
        displayName: u.displayName || data?.displayName || null,
        role: roleValue,
        disabled: !!u.disabled,
        createdAt,
        lastSignInAt: u.metadata?.lastSignInTime ? new Date(u.metadata.lastSignInTime).toISOString() : null,
      };
    });
    if (backfillCount) await backfill.commit().catch((e) => console.error('admin-users: backfill failed (non-fatal):', e));
    users.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    return ok({ users }, event);
  }

  if (!uid) return badRequest('`uid` is required.', event);
  if (action === 'setRole' && !role) return badRequest('`role` is required for setRole.', event);

  try {
    const isSelf = uid === caller.uid;
    const isDemotingFromOwner = action !== 'enable'; // disable or setRole-to-non-owner both remove owner power
    const targetSnap = await adminDb.collection('users').doc(uid).get();
    const targetWasOwner = targetSnap.exists && targetSnap.data().role === 'owner';

    if (isSelf && isDemotingFromOwner && targetWasOwner) {
      return forbidden(event, 'You cannot demote or disable your own owner account.');
    }

    if (targetWasOwner && isDemotingFromOwner) {
      const remainingOwners = await countOwners(uid);
      if (remainingOwners === 0) {
        return forbidden(event, 'Cannot remove the last remaining owner. Promote another owner first.');
      }
    }

    if (action === 'setRole') {
      await adminAuth.setCustomUserClaims(uid, { role });
      await adminDb.collection('users').doc(uid).set({ role }, { merge: true });
    } else if (action === 'disable') {
      await adminAuth.updateUser(uid, { disabled: true });
      await adminDb.collection('users').doc(uid).set({ disabled: true }, { merge: true });
    } else if (action === 'enable') {
      await adminAuth.updateUser(uid, { disabled: false });
      await adminDb.collection('users').doc(uid).set({ disabled: false }, { merge: true });
    }

    // Force the target to re-authenticate with a fresh token on their
    // next request, so role/disable changes take effect immediately
    // rather than waiting out the old token's ~1h lifetime.
    await adminAuth.revokeRefreshTokens(uid);

    await adminDb.collection('auditLog').add({
      type: 'admin-users',
      action,
      targetUid: uid,
      role: role || null,
      byUid: caller.uid,
      at: new Date().toISOString(),
    });

    return ok({ uid, action, role: role || null }, event);
  } catch (err) {
    console.error('admin-users.js error:', err);
    throw err; // guard() turns this into a readable JSON 500
  }
}

export const handler = guard(handlerImpl, 'admin-users', { expose: true });
