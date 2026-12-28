// POST /.netlify/functions/admin-analytics
// admin+. Body: { days? } (default 14, max 30 — each day is one
// Firestore read, so this is intentionally capped).
import { adminDb } from './_lib/firebaseAdmin.js';
import { AuthError } from './_lib/auth.js';
import { requireRole, ForbiddenError } from './_lib/requireRole.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { forbidden, methodNotAllowed, ok, serverError, unauthorized, unprocessable } from './_lib/response.js';
import { guard } from './_lib/guard.js';

const schema = z.object({ days: z.number().min(1).max(30).optional() });

function dateStr(d) {
  return d.toISOString().slice(0, 10);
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

  let body;
  try {
    body = parseBody(event, schema);
  } catch (err) {
    if (err instanceof ValidationError) return unprocessable(event, 'Invalid request body.', err.issues);
    throw err;
  }

  const days = body.days || 14;

  try {
    const dates = Array.from({ length: days }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (days - 1 - i));
      return dateStr(d);
    });

    const snaps = await Promise.all(dates.map((d) => adminDb.collection('stats').doc(d).get()));
    const series = dates.map((d, i) => ({
      date: d,
      signups: snaps[i].data()?.signups || 0,
      completions: Object.values(snaps[i].data()?.completions || {}).reduce((a, b) => a + b, 0),
    }));

    // "Top lessons" derived from completion counts across the window —
    // deliberately NOT tracking raw page views (would mean one Function
    // call + one write per visitor per page load, expensive on Spark).
    const completionTotals = {};
    snaps.forEach((s) => {
      Object.entries(s.data()?.completions || {}).forEach(([nodeId, count]) => {
        completionTotals[nodeId] = (completionTotals[nodeId] || 0) + count;
      });
    });
    const topLessons = Object.entries(completionTotals)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([nodeId, count]) => ({ nodeId, count }));

    return ok({ series, topLessons }, event);
  } catch (err) {
    console.error('admin-analytics.js error:', err);
    throw err; // guard() turns this into a readable JSON 500
  }
}

export const handler = guard(handlerImpl, 'admin-analytics', { expose: true });
