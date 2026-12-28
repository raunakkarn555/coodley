import { describe, it, expect, vi, beforeEach } from 'vitest';

const store = new Map();
let cloud = false;
vi.mock('../netlify/functions/_lib/firebaseAdmin.js', () => {
  const ref = (id) => ({ id, get: async () => ({ exists: store.has(id), data: () => store.get(id) }) });
  const adminDb = {
    collection: () => ({ doc: ref }),
    runTransaction: async (fn) => fn({
      get: async (r) => ({ exists: store.has(r.id), data: () => store.get(r.id) }),
      set: (r, d, o) => store.set(r.id, o?.merge ? { ...(store.get(r.id) || {}), ...d } : d),
    }),
  };
  return { adminDb };
});
vi.mock('../netlify/functions/_lib/auth.js', () => ({ requireUser: async () => ({ uid: 'u1' }), AuthError: class extends Error {} }));
vi.mock('../netlify/functions/_lib/rateLimit.js', () => ({ rateLimit: async () => {}, RateLimitError: class extends Error {} }));
vi.mock('../netlify/functions/_lib/subscription.js', () => ({ hasCloudAccess: async () => cloud }));
vi.mock('../netlify/functions/_lib/cors.js', () => ({ handlePreflight: () => null, corsHeaders: () => ({}) }));

const { handler } = await import('../netlify/functions/path-sync.js');
const put = (units) => handler({ httpMethod: 'PUT', headers: {}, body: JSON.stringify({ units }) });
const get = () => handler({ httpMethod: 'GET', headers: {} });
const body = (r) => { const j = JSON.parse(r.body); return j.data ?? j; };

describe('path-sync free trial', () => {
  beforeEach(() => { store.clear(); cloud = false; });
  it('allows 5 free saves, then stays local (no error, no charge)', async () => {
    for (let i = 1; i <= 5; i++) { const b = body(await put(['u1'])); expect(b.saved).toBe(true); expect(b.used).toBe(i); }
    const sixth = body(await put(['u2']));
    expect(sixth.saved).toBe(false); expect(sixth.exhausted).toBe(true);
    expect(store.get('u1').units).toEqual(['u1']); // 6th did not overwrite
    const g = body(await get());
    expect(g.exhausted).toBe(true); expect(g.units).toBeNull();
  });
  it('cloud plan: unlimited and counter does not grow', async () => {
    cloud = true;
    for (let i = 0; i < 8; i++) expect(body(await put(['u1', 'u4'])).saved).toBe(true);
    expect(store.get('u1').freeSaves).toBe(0);
    expect(body(await get()).units).toEqual(['u1', 'u4']);
  });
  it('rejects bad unit ids', async () => {
    const r = await put(['u99']); expect(r.statusCode).toBe(422);
  });
});
