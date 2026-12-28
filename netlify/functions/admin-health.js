// GET /.netlify/functions/admin-health
// Diagnostic endpoint with NO top-level imports on purpose: if this returns
// JSON, Functions deploy and run fine; the report then says exactly which
// piece (Node version, env var, firebase-admin load, Firestore access) is
// broken. Reveals only booleans / versions — never secret values.
export async function handler() {
  const env = (k) => !!process.env[k];
  const report = {
    ok: true,
    node: process.version,
    nodeOk: Number(process.versions.node.split('.')[0]) >= 22,
    env: {
      FIREBASE_PROJECT_ID: env('FIREBASE_PROJECT_ID'),
      FIREBASE_CLIENT_EMAIL: env('FIREBASE_CLIENT_EMAIL'),
      FIREBASE_PRIVATE_KEY: env('FIREBASE_PRIVATE_KEY'),
      IP_HASH_SALT: env('IP_HASH_SALT'),
      SITE_URL: env('SITE_URL'),
    },
    firebaseAdminLoads: false,
    firestoreReachable: null,
    errors: [],
  };

  try {
    await import('firebase-admin/app');
    await import('firebase-admin/auth');
    await import('firebase-admin/firestore');
    report.firebaseAdminLoads = true;
  } catch (err) {
    report.errors.push(`firebase-admin failed to load: ${String(err?.message || err).slice(0, 300)}`);
  }

  // Import every shared module separately so the culprit (if any) is named.
  report.modules = {};
  for (const name of ['zod', './_lib/cors.js', './_lib/response.js', './_lib/validate.js', './_lib/firebaseAdmin.js', './_lib/auth.js', './_lib/requireRole.js', './_lib/rateLimit.js', './_lib/guard.js']) {
    try {
      await import(name);
      report.modules[name] = 'ok';
    } catch (err) {
      report.modules[name] = `FAILED: ${String(err?.message || err).slice(0, 200)}`;
      report.errors.push(`${name}: ${String(err?.message || err).slice(0, 200)}`);
    }
  }

  if (report.firebaseAdminLoads && report.env.FIREBASE_PROJECT_ID && report.env.FIREBASE_CLIENT_EMAIL && report.env.FIREBASE_PRIVATE_KEY) {
    try {
      const { adminDb } = await import('./_lib/firebaseAdmin.js');
      await adminDb.collection('siteSettings').limit(1).get();
      report.firestoreReachable = true;
    } catch (err) {
      report.firestoreReachable = false;
      report.errors.push(`Firestore: ${String(err?.message || err).slice(0, 300)}`);
    }
  }

  report.ok = report.nodeOk && report.firebaseAdminLoads && report.firestoreReachable !== false && report.errors.length === 0;
  return { statusCode: 200, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(report, null, 2) };
}
