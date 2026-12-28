// POST /.netlify/functions/admin-cloud   (admin or owner)
//   { action: 'search', query }                      → { users }   query = part of an email or name, empty = active grants
//   { action: 'grant', uid, permanent: true }        → lifetime Orbit access, free
//   { action: 'grant', uid, amount, unit }           → free access for `amount` days | months | years from now
//   { action: 'revoke', uid }                        → removes the free grant (a paid plan is never touched)
import { Timestamp, FieldValue } from 'firebase-admin/firestore';
import { adminAuth, adminDb } from './_lib/firebaseAdmin.js';
import { AuthError } from './_lib/auth.js';
import { requireRole, ForbiddenError } from './_lib/requireRole.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { badRequest, forbidden, methodNotAllowed, ok, unauthorized, unprocessable } from './_lib/response.js';
import { isGrantActive, isSubscriptionActive, STAFF_CLOUD_ROLES } from './_lib/subscription.js';
import { guard } from './_lib/guard.js';

const schema = z.object({
  action: z.enum(['search', 'grant', 'revoke']),
  query: z.string().max(200).optional(),
  uid: z.string().min(1).max(128).optional(),
  permanent: z.boolean().optional(),
  amount: z.number().int().min(1).max(3650).optional(),
  unit: z.enum(['days', 'months', 'years']).optional(),
});

export function grantEnd(amount, unit, now = new Date()) {
  const end = new Date(now);
  if (unit === 'days') end.setUTCDate(end.getUTCDate() + amount);
  else end.setUTCMonth(end.getUTCMonth() + amount * (unit === 'years' ? 12 : 1));
  return end;
}

const view = (u, d = {}) => ({
  uid: u.uid,
  email: u.email || d.email || null,
  displayName: u.displayName || d.displayName || null,
  role: u.customClaims?.role || d.role || 'user',
  staff: STAFF_CLOUD_ROLES.includes(u.customClaims?.role || d.role),
  paidUntil: isSubscriptionActive(d.subscription) ? d.subscription.expiresAtISO || null : null,
  grant: isGrantActive(d.cloudGrant) ? { permanent: !!d.cloudGrant.permanent, expiresAt: d.cloudGrant.expiresAtISO || null } : null,
});

async function withDocs(authUsers) {
  if (!authUsers.length) return [];
  const snaps = await adminDb.getAll(...authUsers.map((u) => adminDb.collection('users').doc(u.uid)));
  return authUsers.map((u, i) => view(u, snaps[i].exists ? snaps[i].data() : {}));
}

async function search(query) {
  const q = (query || '').trim().toLowerCase();
  if (!q) {
    const snap = await adminDb.collection('users').where('cloudGrant.active', '==', true).limit(100).get();
    return snap.docs.map((d) => view({ uid: d.id }, d.data())).filter((u) => u.grant);
  }
  const found = [];
  let pageToken;
  let scanned = 0;
  do {
    const page = await adminAuth.listUsers(1000, pageToken);
    found.push(...page.users.filter((u) => `${u.email || ''} ${u.displayName || ''}`.toLowerCase().includes(q)));
    scanned += page.users.length;
    pageToken = page.pageToken;
  } while (pageToken && found.length < 20 && scanned < 20000);
  return withDocs(found.slice(0, 20));
}

async function handlerImpl(event) {
  if (event.httpMethod !== 'POST') return methodNotAllowed(event, ['POST']);
  let caller;
  try {
    caller = await requireRole(event, ['admin']);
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

  const { action, uid, permanent, amount, unit } = body;
  if (action === 'search') return ok({ users: await search(body.query) }, event);
  if (!uid) return badRequest('`uid` is required.', event);

  const ref = adminDb.collection('users').doc(uid);
  const now = new Date().toISOString();
  let grant = null;
  if (action === 'grant') {
    if (!permanent && !(amount && unit)) return badRequest('Choose permanent access or a duration.', event);
    const end = permanent ? null : grantEnd(amount, unit);
    grant = { active: true, permanent: !!permanent, expiresAt: end ? Timestamp.fromDate(end) : null, expiresAtISO: end ? end.toISOString() : null, byUid: caller.uid, updatedAt: now };
  }
  const account = await adminAuth.getUser(uid);
  // update() inside set+merge would keep old keys, so the whole field is replaced or deleted.
  await ref.set({ uid, email: account.email || null }, { merge: true });
  await ref.update({ cloudGrant: grant || FieldValue.delete() });
  await adminDb.collection('auditLog').add({ type: 'admin-cloud', action, targetUid: uid, permanent: !!permanent, amount: amount || null, unit: unit || null, byUid: caller.uid, at: now });
  const snap = await ref.get();
  return ok({ user: view(account, snap.data()) }, event);
}

export const handler = guard(handlerImpl, 'admin-cloud', { expose: true });
