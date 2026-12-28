// POST /.netlify/functions/create-order   (auth required)
// Body: { type?: 'cloud' | 'donation' | 'ebook', phone, months?, amount?, ebookId? }
//   cloud    → Cashfree order for `months` (default 1) of Coodley Orbit (server decides the price)
//   donation → voluntary donation of `amount` INR (₹10–₹50,000); gives no plan/access
//   ebook    → one paid ebook (price decided by the server from ebooks/{ebookId}; Orbit members get a discount)
// Returns { orderId, paymentSessionId, env } — the browser then opens Cashfree Checkout.
import { adminDb } from './_lib/firebaseAdmin.js';
import { requireUser, AuthError } from './_lib/auth.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { rateLimit, RateLimitError } from './_lib/rateLimit.js';
import { handlePreflight } from './_lib/cors.js';
import { createCashfreeOrder, cashfreeConfig, planConfig } from './_lib/cashfree.js';
import { json, methodNotAllowed, notFound, ok, serverError, tooManyRequests, unauthorized, unprocessable } from './_lib/response.js';
import { guard } from './_lib/guard.js';
import { getEbook, hasPurchased, priceFor } from './_lib/ebooks.js';
import { isCloudUser } from './_lib/quota.js';
import { MAX_PLAN_MONTHS, ORBIT_LIVE, planDays } from '../../src/config/plans.js';

const schema = z
  .object({
    type: z.enum(['cloud', 'donation', 'ebook']).default('cloud'),
    ebookId: z.string().min(1).max(60).optional(), // ebook orders only
    phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number.'),
    amount: z.number().int().min(10).max(50000).optional(), // donations only (INR)
    months: z.number().int().min(1).max(MAX_PLAN_MONTHS).default(1), // plan orders only
  })
  .refine((v) => v.type !== 'donation' || typeof v.amount === 'number', { message: 'Donation amount is required.', path: ['amount'] })
  .refine((v) => v.type !== 'ebook' || !!v.ebookId, { message: 'ebookId is required.', path: ['ebookId'] });
const SITE_URL = process.env.SITE_URL || process.env.URL || 'https://coodley.in';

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
    await rateLimit(event, 'create-order', { limit: 10, windowSeconds: 600 });
  } catch (err) {
    if (err instanceof RateLimitError) return tooManyRequests(event, undefined, err.retryAfterSeconds);
    throw err;
  }

  try {
    const isDonation = body.type === 'donation';
    const isEbook = body.type === 'ebook';
    let ebook = null;
    const isPlan = !isDonation && !isEbook;
    if (isPlan && !ORBIT_LIVE) return unprocessable(event, 'Orbit plan is not active yet. It will start soon after launch.');
    const { price: monthPrice, days: monthDays } = planConfig();
    const days = planDays(body.months, monthDays);
    let price = isDonation ? body.amount : monthPrice * body.months;
    if (isEbook) {
      ebook = await getEbook(body.ebookId);
      if (!ebook || ebook.status !== 'published') return notFound(event, 'Ebook not found.');
      price = priceFor(ebook, await isCloudUser(user.uid));
      if (price <= 0) return unprocessable(event, 'This ebook is free — just download it.');
      if (await hasPurchased(user.uid, ebook.id)) return json(409, { ok: false, error: 'You already own this ebook — download it from Dashboard → My Ebooks.' }, event);
    }
    const { env } = cashfreeConfig();
    const orderId = `cdl_${user.uid.slice(0, 10)}_${Date.now()}`.replace(/[^A-Za-z0-9_-]/g, '');

    const order = await createCashfreeOrder({
      order_id: orderId,
      order_amount: price,
      order_currency: 'INR',
      customer_details: { customer_id: user.uid.slice(0, 50), customer_email: user.email || 'noemail@coodley.in', customer_phone: body.phone },
      order_meta: {
        return_url: isDonation
          ? `${SITE_URL}/support/?order_id={order_id}`
          : isEbook
            ? `${SITE_URL}/ebooks/${ebook.slug}/?order_id={order_id}`
            : `${SITE_URL}/dashboard/billing?order_id={order_id}`,
        notify_url: `${SITE_URL}/.netlify/functions/cashfree-webhook`,
      },
      order_note: isDonation ? 'Coodley donation' : isEbook ? `Coodley ebook — ${ebook.title}`.slice(0, 100) : `Coodley Orbit — ${body.months} month${body.months > 1 ? 's' : ''}`,
    });

    await adminDb.collection('orders').doc(orderId).set({
      uid: user.uid,
      amount: price,
      currency: 'INR',
      status: 'CREATED',
      plan: isDonation ? 'donation' : isEbook ? 'ebook' : 'cloud',
      ...(isEbook ? { ebookId: ebook.id } : {}),
      ...(isPlan ? { months: body.months, days } : {}),
      createdAt: new Date().toISOString(),
    });

    return ok({ orderId, paymentSessionId: order.payment_session_id, env }, event);
  } catch (err) {
    console.error('create-order error:', err);
    return serverError(event, 'Could not start the payment. Please try again in a moment.');
  }
}

export const handler = guard(handlerImpl, 'create-order');
