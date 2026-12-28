// Which Orbit plan applies to this account. The server and firestore.rules enforce the same order.
export const FOREVER_MS = Date.UTC(9999, 11, 31);

export function effectivePlan(role, paid, grant, now = Date.now()) {
  const plan = (expiresAtMs, source) => ({ status: 'active', plan: 'cloud', expiresAtMs, source, permanent: expiresAtMs === FOREVER_MS });
  if (role === 'admin' || role === 'owner') return plan(FOREVER_MS, 'staff');
  const grantMs = grant ? (grant.permanent ? FOREVER_MS : grant.expiresAtMs) : 0;
  const paidMs = paid?.status === 'active' ? paid.expiresAtMs : 0;
  if (grantMs > now && grantMs >= paidMs) return plan(grantMs, 'grant');
  if (paidMs > now) return { ...paid, source: 'paid', permanent: false };
  return paid || (grantMs ? { status: 'ended', plan: 'cloud', expiresAtMs: grantMs, source: 'grant', permanent: false } : null);
}
