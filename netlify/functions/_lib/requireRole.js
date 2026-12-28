// Coodley — role-based authorization, layered on top of requireUser.
//
// Role hierarchy: user < editor < admin < owner. requireRole(['editor'])
// means "editor or higher" by default (pass `exact: true` to require an
// exact match, e.g. owner-only actions like admin-users role changes).
import { requireUser, AuthError } from './auth.js';

const RANK = { user: 0, editor: 1, admin: 2, owner: 3 };

export class ForbiddenError extends Error {}

/**
 * @param {import('aws-lambda').HandlerEvent} event
 * @param {string[]} roles minimum role(s) allowed, e.g. ['editor'] or ['owner']
 * @param {{ exact?: boolean }} [opts]
 */
export async function requireRole(event, roles, opts = {}) {
  const user = await requireUser(event); // throws AuthError -> caller returns 401
  const minRank = Math.min(...roles.map((r) => RANK[r] ?? 99));
  const userRank = RANK[user.role] ?? 0;

  const allowed = opts.exact ? roles.includes(user.role) : userRank >= minRank;
  if (!allowed) {
    throw new ForbiddenError(`Requires role: ${roles.join(' or ')} (you are: ${user.role}).`);
  }
  return user;
}

export { AuthError };
