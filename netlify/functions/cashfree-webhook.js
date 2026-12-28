// POST /.netlify/functions/cashfree-webhook   (called by Cashfree, no user auth)
// Verifies x-webhook-signature (HMAC-SHA256 base64 of timestamp + rawBody) and
// activates the Orbit plan on PAYMENT_SUCCESS_WEBHOOK. Set this URL in
// Cashfree dashboard → Developers → Webhooks.
import { verifyWebhookSignature } from './_lib/cashfree.js';
import { activateFromOrder } from './_lib/subscription.js';
import { guard } from './_lib/guard.js';

const res = (statusCode, body) => ({ statusCode, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

async function handlerImpl(event) {
  if (event.httpMethod !== 'POST') return res(405, { ok: false });

  const raw = event.isBase64Encoded ? Buffer.from(event.body || '', 'base64').toString('utf8') : event.body || '';
  const sig = event.headers?.['x-webhook-signature'];
  const ts = event.headers?.['x-webhook-timestamp'];

  try {
    if (!verifyWebhookSignature(raw, ts, sig)) return res(401, { ok: false, error: 'Bad signature' });
  } catch (err) {
    console.error('cashfree-webhook config error:', err);
    return res(500, { ok: false });
  }

  let payload;
  try {
    payload = JSON.parse(raw);
  } catch {
    return res(400, { ok: false });
  }

  try {
    if (payload.type === 'PAYMENT_SUCCESS_WEBHOOK' && payload.data?.payment?.payment_status === 'SUCCESS') {
      await activateFromOrder(payload.data.order.order_id, payload.data.order.order_amount);
    }
    // Other event types (failed / user-dropped) need no action — always ack with 200.
    return res(200, { ok: true });
  } catch (err) {
    console.error('cashfree-webhook error:', err);
    return res(500, { ok: false }); // Cashfree retries on non-2xx
  }
}

export const handler = guard(handlerImpl, 'cashfree-webhook');
