// POST /.netlify/functions/admin-projects
// Body: { action: 'list'|'approve'|'reject', ...}. editor+ can list,
// admin+ can approve/reject (consistent with content publish gating).
import { adminDb } from './_lib/firebaseAdmin.js';
import { AuthError } from './_lib/auth.js';
import { requireRole, ForbiddenError } from './_lib/requireRole.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { badRequest, forbidden, methodNotAllowed, ok, serverError, unauthorized, unprocessable } from './_lib/response.js';
import { guard } from './_lib/guard.js';

const schema = z.object({
  action: z.enum(['list', 'approve', 'reject']),
  projectId: z.string().optional(),
  status: z.enum(['pending', 'approved', 'rejected']).optional(),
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

  if (['approve', 'reject'].includes(body.action) && !['admin', 'owner'].includes(caller.role)) {
    return forbidden(event, 'Editors cannot approve or reject submissions — ask an admin.');
  }

  try {
    if (body.action === 'list') {
      const status = body.status || 'pending';
      const snap = await adminDb.collection('projects').where('status', '==', status).limit(300).get();
      const items = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
        .slice(0, 100);
      return ok({ items }, event);
    }

    if (!body.projectId) return badRequest('`projectId` is required.', event);
    const ref = adminDb.collection('projects').doc(body.projectId);
    const snap = await ref.get();
    if (!snap.exists) return badRequest('Project not found.', event);

    const newStatus = body.action === 'approve' ? 'approved' : 'rejected';
    await ref.update({ status: newStatus, reviewedAt: new Date().toISOString(), reviewedBy: caller.uid });
    await adminDb.collection('auditLog').add({ type: 'admin-projects', action: body.action, projectId: body.projectId, byUid: caller.uid, at: new Date().toISOString() });

    return ok({ id: body.projectId, status: newStatus }, event);
  } catch (err) {
    console.error('admin-projects.js error:', err);
    throw err; // guard() turns this into a readable JSON 500
  }
}

export const handler = guard(handlerImpl, 'admin-projects', { expose: true });
