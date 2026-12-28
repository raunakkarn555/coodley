// GET /.netlify/functions/admin-ping
// Minimal role-gated endpoint used to smoke-test the auth pipeline:
// no token -> 401, editor -> 403 (requires 'admin' or higher), admin/owner -> 200.
import { handlePreflight } from './_lib/cors.js';
import { AuthError } from './_lib/auth.js';
import { requireRole, ForbiddenError } from './_lib/requireRole.js';
import { forbidden, methodNotAllowed, ok, serverError, unauthorized } from './_lib/response.js';
import { guard } from './_lib/guard.js';

async function handlerImpl(event) {
  const preflight = handlePreflight(event);
  if (preflight) return preflight;

  if (event.httpMethod !== 'GET') return methodNotAllowed(event, ['GET', 'OPTIONS']);

  try {
    const user = await requireRole(event, ['admin']);
    return ok({ pong: true, uid: user.uid, role: user.role }, event);
  } catch (err) {
    if (err instanceof AuthError) return unauthorized(event, err.message);
    if (err instanceof ForbiddenError) return forbidden(event, err.message);
    console.error('admin-ping.js error:', err);
    throw err; // guard() turns this into a readable JSON 500
  }
}

export const handler = guard(handlerImpl, 'admin-ping', { expose: true });
