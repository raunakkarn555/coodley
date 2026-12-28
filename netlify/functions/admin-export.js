// POST /.netlify/functions/admin-export
// owner-only. Body: { collection, cursor? }
// Returns one page (<=200 docs) of a collection so the browser can page
// through and assemble a full backup without one function call reading
// (and billing) the entire collection at once, and without any single
// call risking a timeout on a large collection.
import { adminDb } from './_lib/firebaseAdmin.js';
import { AuthError } from './_lib/auth.js';
import { requireRole, ForbiddenError } from './_lib/requireRole.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { rateLimit, RateLimitError } from './_lib/rateLimit.js';
import { forbidden, methodNotAllowed, ok, serverError, tooManyRequests, unauthorized, unprocessable } from './_lib/response.js';
import { guard } from './_lib/guard.js';

const EXPORTABLE_COLLECTIONS = [
  'nodes',
  'lessonBodies',
  'posts',
  'imageLinks',
  'siteSettings',
  'redirects',
  'slugs',
  'users',
  'auditLog',
];
const PAGE_SIZE = 200;

const schema = z.object({
  collection: z.enum(EXPORTABLE_COLLECTIONS),
  cursor: z.string().optional(),
});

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

  try {
    // Deliberately tight: exporting the whole database is a rare,
    // deliberate owner action, not something to allow rapid-fire.
    await rateLimit(event, 'admin-export', { limit: 30, windowSeconds: 60 });
  } catch (err) {
    if (err instanceof RateLimitError) return tooManyRequests(event, undefined, err.retryAfterSeconds);
    throw err;
  }

  try {
    let query = adminDb.collection(body.collection).orderBy('__name__').limit(PAGE_SIZE);
    if (body.cursor) {
      const cursorSnap = await adminDb.collection(body.collection).doc(body.cursor).get();
      if (cursorSnap.exists) query = query.startAfter(cursorSnap);
    }
    const snap = await query.get();
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    const nextCursor = items.length === PAGE_SIZE ? items[items.length - 1].id : null;

    if (!body.cursor) {
      await adminDb.collection('auditLog').add({
        type: 'admin-export',
        action: 'export-started',
        collection: body.collection,
        byUid: caller.uid,
        at: new Date().toISOString(),
      });
    }

    return ok({ collection: body.collection, items, nextCursor, readCount: items.length }, event);
  } catch (err) {
    console.error('admin-export.js error:', err);
    throw err; // guard() turns this into a readable JSON 500
  }
}

export const handler = guard(handlerImpl, 'admin-export', { expose: true });
