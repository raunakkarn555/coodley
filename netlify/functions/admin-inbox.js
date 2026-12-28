// POST /.netlify/functions/admin-inbox
// Body: { action: 'list'|'markRead'|'delete', ... }. editor+ can read/mark-read; admin+ can delete.
import { adminDb } from './_lib/firebaseAdmin.js';
import { AuthError } from './_lib/auth.js';
import { requireRole, ForbiddenError } from './_lib/requireRole.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { badRequest, forbidden, methodNotAllowed, ok, serverError, unauthorized, unprocessable } from './_lib/response.js';
import { guard } from './_lib/guard.js';

const schema = z.object({
  action: z.enum(['list', 'markRead', 'delete']),
  entryId: z.string().optional(),
  type: z.enum(['contact', 'report', 'spam', 'all']).optional(),
});

async function handlerImpl(event) {
  if (event.httpMethod !== 'POST') return methodNotAllowed(event, ['POST']);

  let caller;
  try {
    caller = await requireRole(event, ['editor']);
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
    if (body.action === 'list') {
      // No composite index needed: filter in Firestore, sort here.
      const byNewest = (a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
      const col = adminDb.collection('inbox');
      const wantsSpam = body.type === 'spam';
      const typeFilter = body.type && !['all', 'spam'].includes(body.type) ? body.type : null;
      const snap = typeFilter ? await col.where('type', '==', typeFilter).limit(300).get() : await col.limit(300).get();
      const items = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .filter((e) => (wantsSpam ? e.spam === true : e.spam !== true)) // honeypot-flagged messages only appear under "spam"
        .sort(byNewest)
        .slice(0, 100);
      return ok({ items }, event);
    }

    if (body.action === 'markRead') {
      if (!body.entryId) return badRequest('`entryId` is required.', event);
      await adminDb.collection('inbox').doc(body.entryId).update({ read: true, readBy: caller.uid, readAt: new Date().toISOString() });
      return ok({ id: body.entryId }, event);
    }

    if (body.action === 'delete') {
      if (!['admin', 'owner'].includes(caller.role)) return forbidden(event, 'Only an admin or the owner can delete messages.');
      if (!body.entryId) return badRequest('`entryId` is required.', event);
      await adminDb.collection('inbox').doc(body.entryId).delete();
      await adminDb.collection('auditLog').add({ type: 'admin-inbox', action: 'delete', entryId: body.entryId, byUid: caller.uid, at: new Date().toISOString() });
      return ok({ id: body.entryId }, event);
    }

    return badRequest('Unknown action.', event);
  } catch (err) {
    console.error('admin-inbox.js error:', err);
    throw err; // guard() turns this into a readable JSON 500
  }
}

export const handler = guard(handlerImpl, 'admin-inbox', { expose: true });
