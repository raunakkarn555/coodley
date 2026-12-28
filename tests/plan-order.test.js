import { beforeEach, describe, expect, it, vi } from 'vitest';

const db = new Map();
const ref = (path) => ({
  path,
  get: async () => ({ exists: db.has(path), data: () => db.get(path) }),
  set: async (v) => void db.set(path, v),
});
const adminDb = {
  collection: (c) => ({ doc: (id) => ref(`${c}/${id}`) }),
  runTransaction: (fn) => fn({
    get: (r) => r.get(),
    update: (r, v) => db.set(r.path, { ...db.get(r.path), ...v }),
    set: (r, v) => db.set(r.path, { ...db.get(r.path), ...v }),
  }),
};
const sent = [];
vi.mock('../netlify/functions/_lib/firebaseAdmin.js', () => ({ adminDb, adminAuth: {} }));
vi.mock('../netlify/functions/_lib/auth.js', () => ({ requireUser: async () => ({ uid: 'user12345678', email: 'a@b.in' }), AuthError: class extends Error {} }));
vi.mock('../netlify/functions/_lib/rateLimit.js', () => ({ rateLimit: async () => {}, RateLimitError: class extends Error {} }));
vi.mock('../src/config/plans.js', async (load) => ({ ...(await load()), ORBIT_LIVE: true }));
vi.mock('../netlify/functions/_lib/guard.js', () => ({ guard: (h) => h }));
vi.mock('../netlify/functions/_lib/cashfree.js', () => ({
  planConfig: () => ({ price: 39, days: 30 }),
  cashfreeConfig: () => ({ env: 'sandbox' }),
  createCashfreeOrder: async (o) => { sent.push(o); return { payment_session_id: 's' }; },
}));

const { handler } = await import('../netlify/functions/create-order.js');
const { activateFromOrder } = await import('../netlify/functions/_lib/subscription.js');
const call = async (body) => handler({ httpMethod: 'POST', headers: {}, body: JSON.stringify({ phone: '9876543210', ...body }) });

describe('Coodley Orbit orders', () => {
  beforeEach(() => { db.clear(); sent.length = 0; });

  it.each([[undefined, 39, 30], [2, 78, 60], [6, 234, 180], [12, 468, 365], [5, 195, 150]])('months=%s charges %i for %i days', async (months, amount, days) => {
    const res = await call({ months });
    expect(res.statusCode).toBe(200);
    expect(sent[0].order_amount).toBe(amount);
    const { orderId } = JSON.parse(res.body).data;
    const before = Date.now();
    const out = await activateFromOrder(orderId, amount);
    expect(out.activated).toBe(true);
    expect(Math.round((Date.parse(out.expiresAt) - before) / 86400000)).toBe(days);
    expect((await activateFromOrder(orderId, amount)).reason).toBe('already-paid');
  });

  it('rejects bad month counts', async () => {
    for (const months of [0, -1, 1.5, 37, '6']) expect((await call({ months })).statusCode).toBe(422);
    expect(sent).toHaveLength(0);
  });

  it('does not activate when less than the order amount is paid', async () => {
    const { orderId } = JSON.parse((await call({ months: 12 })).body).data;
    expect((await activateFromOrder(orderId, 39)).reason).toBe('amount-mismatch');
  });
});
