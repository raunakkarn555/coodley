// POST /.netlify/functions/publish-queue
// Body: { action: 'list'|'clear' }
// editor+ can list (see what's pending); admin+ can clear (mark all
// pending entries as deployed — used right after a successful `deploy`
// call, or if someone deployed manually via the Netlify dashboard).
import { adminDb } from './_lib/firebaseAdmin.js';
import { AuthError } from './_lib/auth.js';
import { requireRole, ForbiddenError } from './_lib/requireRole.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { badRequest, forbidden, methodNotAllowed, ok, serverError, unauthorized, unprocessable } from './_lib/response.js';
import { guard } from './_lib/guard.js';

const schema = z.object({ action: z.enum(['list', 'clear']) });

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
      const snap = await adminDb.collection('deployQueue').where('deployed', '==', false).limit(500).get();
      const items = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => String(a.createdAt || '').localeCompare(String(b.createdAt || '')))
        .slice(0, 200);
      return ok({ items }, event);
    }

    if (body.action === 'clear') {
      if (!['admin', 'owner'].includes(caller.role)) return forbidden(event, 'Only admins and owners can clear the publish queue.');
      const snap = await adminDb.collection('deployQueue').where('deployed', '==', false).limit(500).get();
      const batch = adminDb.batch();
      snap.docs.forEach((d) => batch.update(d.ref, { deployed: true, deployedAt: new Date().toISOString(), deployedBy: caller.uid }));
      await batch.commit();
      await adminDb.collection('auditLog').add({ type: 'publish-queue', action: 'clear', byUid: caller.uid, count: snap.size, at: new Date().toISOString() });
      return ok({ cleared: snap.size }, event);
    }

    return badRequest('Unknown action.', event);
  } catch (err) {
    console.error('publish-queue.js error:', err);
    throw err; // guard() turns this into a readable JSON 500
  }
}

export const handler = guard(handlerImpl, 'publish-queue', { expose: true });
