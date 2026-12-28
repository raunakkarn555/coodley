// POST /.netlify/functions/feedback
// Public (no auth required — feedback should work for guests too). Body:
//   { type: 'helpful', nodeId, helpful: boolean }
//   { type: 'report', nodeId, message }
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb } from './_lib/firebaseAdmin.js';
import { optionalUser } from './_lib/auth.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { rateLimit, RateLimitError } from './_lib/rateLimit.js';
import { handlePreflight } from './_lib/cors.js';
import { methodNotAllowed, ok, serverError, tooManyRequests, unprocessable } from './_lib/response.js';
import { guard } from './_lib/guard.js';
import { consumeQuota, QuotaError, quotaResponse } from './_lib/quota.js';

const schema = z.union([
  z.object({ type: z.literal('helpful'), nodeId: z.string(), helpful: z.boolean() }),
  z.object({ type: z.literal('report'), nodeId: z.string(), message: z.string().min(5).max(1000) }),
]);

async function handlerImpl(event) {
  const preflight = handlePreflight(event);
  if (preflight) return preflight;
  if (event.httpMethod !== 'POST') return methodNotAllowed(event, ['POST', 'OPTIONS']);

  let body;
  try {
    body = parseBody(event, schema);
  } catch (err) {
    if (err instanceof ValidationError) return unprocessable(event, 'Invalid request body.', err.issues);
    throw err;
  }

  try {
    await rateLimit(event, 'feedback', { limit: 20, windowSeconds: 60 });
  } catch (err) {
    if (err instanceof RateLimitError) return tooManyRequests(event, undefined, err.retryAfterSeconds);
    throw err;
  }

  try {
    const user = await optionalUser(event);
    if (user) {
      try {
        await consumeQuota(user.uid, 'feedback');
      } catch (err) {
        if (err instanceof QuotaError) return quotaResponse(event, err);
        throw err;
      }
    }
    const now = new Date().toISOString();

    if (body.type === 'helpful') {
      // One lightweight counter doc per lesson rather than one row per
      // vote — cheap to read for a future "N people found this helpful"
      // display, and avoids an inbox entry per thumbs-up click.
      const ref = adminDb.collection('lessonFeedback').doc(body.nodeId);
      await ref.set(
        { [body.helpful ? 'helpfulCount' : 'notHelpfulCount']: FieldValue.increment(1), updatedAt: now },
        { merge: true },
      );
      return ok({ recorded: true }, event);
    }

    // type === 'report'
    await adminDb.collection('inbox').add({
      type: 'report',
      nodeId: body.nodeId,
      message: body.message,
      byUid: user?.uid || null,
      byEmail: user?.email || null,
      read: false,
      createdAt: now,
    });
    return ok({ recorded: true }, event);
  } catch (err) {
    console.error('feedback.js error:', err);
    return serverError(event);
  }
}

export const handler = guard(handlerImpl, 'feedback');
