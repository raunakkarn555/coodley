// POST /.netlify/functions/verify-payment   (auth required)
// Body: { orderId } — called when the user returns from Cashfree Checkout.
// Asks Cashfree directly (never trusts the browser) and activates the plan if PAID.
import { adminDb } from './_lib/firebaseAdmin.js';
import { requireUser, AuthError } from './_lib/auth.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { handlePreflight } from './_lib/cors.js';
import { getCashfreeOrder } from './_lib/cashfree.js';
import { activateFromOrder } from './_lib/subscription.js';
import { forbidden, methodNotAllowed, notFound, ok, serverError, unauthorized, unprocessable } from './_lib/response.js';
import { guard } from './_lib/guard.js';

const schema = z.object({ orderId: z.string().regex(/^[A-Za-z0-9_-]{5,60}$/) });

async function handlerImpl(event) {
  const preflight = handlePreflight(event);
  if (preflight) return preflight;
  if (event.httpMethod !== 'POST') return methodNotAllowed(event, ['POST', 'OPTIONS']);

  let user;
  try {
    user = await requireUser(event);
  } catch (err) {
    if (err instanceof AuthError) return unauthorized(event, err.message);
    throw err;
  }

  let body;
  try {
    body = parseBody(event, schema);
  } catch (err) {
    if (err instanceof ValidationError) return unprocessable(event, 'Invalid request body.', err.issues);
    throw err;
  }

  try {
    const orderSnap = await adminDb.collection('orders').doc(body.orderId).get();
    if (!orderSnap.exists) return notFound(event, 'Order not found.');
    if (orderSnap.data().uid !== user.uid) return forbidden(event);

    const cf = await getCashfreeOrder(body.orderId);
    if (cf.order_status !== 'PAID') return ok({ status: cf.order_status || 'PENDING', active: false }, event);

    const result = await activateFromOrder(body.orderId, cf.order_amount);
    const plan = orderSnap.data().plan;
    return ok(
      {
        status: 'PAID',
        active: true,
        orderId: body.orderId,
        amount: cf.order_amount,
        donation: plan === 'donation' || !!result.donation,
        ebook: plan === 'ebook',
        ebookId: plan === 'ebook' ? orderSnap.data().ebookId : null,
        expiresAt: result.expiresAt || null,
        months: orderSnap.data().months || null,
        days: orderSnap.data().days || null,
      },
      event,
    );
  } catch (err) {
    console.error('verify-payment error:', err);
    return serverError(event);
  }
}

export const handler = guard(handlerImpl, 'verify-payment');
