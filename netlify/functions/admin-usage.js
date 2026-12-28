// POST /.netlify/functions/admin-usage
// admin+. Real Firestore usage for the Spark (free) quota, read from the Google
// Cloud Monitoring API with the same service account the other Functions use.
// The account needs the "Monitoring Viewer" role once (IAM page); until then the
// response says so and the page shows the setup steps. No usage number is estimated.
import { adminApp, adminDb } from './_lib/firebaseAdmin.js';
import { AuthError } from './_lib/auth.js';
import { requireRole, ForbiddenError } from './_lib/requireRole.js';
import { rateLimit, RateLimitError } from './_lib/rateLimit.js';
import { forbidden, methodNotAllowed, ok, tooManyRequests, unauthorized } from './_lib/response.js';
import { guard } from './_lib/guard.js';

const DAYS = 14;
const CACHE_MS = 5 * 60 * 1000;
let cache = null; // per warm Function instance

// Firestore's daily free quota resets at midnight Pacific time.
const pacificDay = (ms) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles' }).format(new Date(ms));

async function series(token, metric, { seconds, period, aligner }) {
  const end = Date.now();
  const points = [];
  let pageToken = '';
  do {
    const q = new URLSearchParams({
      filter: `metric.type="firestore.googleapis.com/${metric}"`,
      'interval.startTime': new Date(end - seconds * 1000).toISOString(),
      'interval.endTime': new Date(end).toISOString(),
      'aggregation.alignmentPeriod': `${period}s`,
      'aggregation.perSeriesAligner': aligner,
      'aggregation.crossSeriesReducer': 'REDUCE_SUM',
    });
    if (pageToken) q.set('pageToken', pageToken);
    const res = await fetch(`https://monitoring.googleapis.com/v3/projects/${process.env.FIREBASE_PROJECT_ID}/timeSeries?${q}`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(7000),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(data?.error?.message || `Monitoring API ${res.status}`), { status: res.status });
    for (const ts of data.timeSeries || []) {
      for (const p of ts.points || []) {
        points.push({ end: Date.parse(p.interval.endTime), value: Number(p.value.int64Value ?? p.value.doubleValue ?? 0) });
      }
    }
    pageToken = data.nextPageToken || '';
  } while (pageToken);
  return points;
}

async function operations(token, kind) {
  const opts = { seconds: DAYS * 86400, period: 900, aligner: 'ALIGN_SUM' };
  let points = await series(token, `document/${kind}_ops_count`, opts);
  if (!points.length) points = await series(token, `document/${kind}_count`, opts);
  const byDay = {};
  for (const p of points) {
    const day = pacificDay(p.end - 1000);
    byDay[day] = (byDay[day] || 0) + p.value;
  }
  return byDay;
}

async function firestoreUsage() {
  const { access_token: token } = await adminApp.options.credential.getAccessToken();
  const [reads, writes, deletes, storage] = await Promise.all([
    operations(token, 'read'),
    operations(token, 'write'),
    operations(token, 'delete'),
    series(token, 'storage/data_and_index_storage_bytes', { seconds: 3 * 86400, period: 3600, aligner: 'ALIGN_MEAN' }),
  ]);
  const days = Array.from({ length: DAYS }, (_, i) => pacificDay(Date.now() - (DAYS - 1 - i) * 86400000));
  const latest = storage.sort((a, b) => b.end - a.end)[0];
  return {
    today: days[days.length - 1],
    series: days.map((d) => ({ date: d, reads: reads[d] || 0, writes: writes[d] || 0, deletes: deletes[d] || 0 })),
    storageBytes: latest ? Math.round(latest.value) : null,
  };
}

// Aggregation counts are cheap: 1 read per 1000 documents counted.
async function appCounts() {
  const names = ['users', 'certificates', 'progress', 'inbox', 'projects', 'orders'];
  const results = await Promise.allSettled(names.map((n) => adminDb.collection(n).count().get()));
  return Object.fromEntries(names.map((n, i) => [n, results[i].status === 'fulfilled' ? results[i].value.data().count : null]));
}

function reason(err) {
  const msg = String(err?.message || '');
  if (/has not been used|is disabled|SERVICE_DISABLED/i.test(msg)) return 'api-disabled';
  if (err?.status === 403 || /PERMISSION_DENIED|permission/i.test(msg)) return 'no-permission';
  return 'error';
}

async function handlerImpl(event) {
  if (event.httpMethod !== 'POST') return methodNotAllowed(event, ['POST']);
  try {
    await requireRole(event, ['admin']);
  } catch (err) {
    if (err instanceof AuthError) return unauthorized(event, err.message);
    if (err instanceof ForbiddenError) return forbidden(event, err.message);
    throw err;
  }
  try {
    await rateLimit(event, 'admin-usage', { limit: 10, windowSeconds: 60 });
  } catch (err) {
    if (err instanceof RateLimitError) return tooManyRequests(event, undefined, err.retryAfterSeconds);
    throw err;
  }

  if (cache && Date.now() - cache.at < CACHE_MS) return ok(cache.data, event);

  const [usage, counts] = await Promise.allSettled([firestoreUsage(), appCounts()]);
  const data = {
    fetchedAt: new Date().toISOString(),
    projectId: process.env.FIREBASE_PROJECT_ID || null,
    serviceAccount: process.env.FIREBASE_CLIENT_EMAIL || null, // an email address, not a secret key
    firestore: usage.status === 'fulfilled' ? usage.value : null,
    problem: usage.status === 'fulfilled' ? null : { code: reason(usage.reason), message: String(usage.reason?.message || '').slice(0, 300) },
    counts: counts.status === 'fulfilled' ? counts.value : null,
  };
  if (data.firestore) cache = { at: Date.now(), data };
  return ok(data, event);
}

export const handler = guard(handlerImpl, 'admin-usage', { expose: true });
