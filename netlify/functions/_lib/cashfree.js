// Coodley — Cashfree Payments (PG API) helpers.
//
// Env (server-only, set in Netlify):
//   CASHFREE_APP_ID, CASHFREE_SECRET_KEY   — from Cashfree dashboard → Developers → API Keys
//   CASHFREE_ENV                            — 'sandbox' (default) or 'production'
//   CLOUD_PLAN_PRICE_INR                    — default 39
//   CLOUD_PLAN_DAYS                         — default 30
// The webhook signature is verified with the same CASHFREE_SECRET_KEY.
import { createHmac } from 'node:crypto';
import { safeEqual } from './crypto.js';

const API_VERSION = '2023-08-01';

export function cashfreeConfig() {
  const appId = process.env.CASHFREE_APP_ID;
  const secret = process.env.CASHFREE_SECRET_KEY;
  if (!appId || !secret) throw new Error('Cashfree is not configured (CASHFREE_APP_ID / CASHFREE_SECRET_KEY missing).');
  const env = process.env.CASHFREE_ENV === 'production' ? 'production' : 'sandbox';
  return {
    appId,
    secret,
    env,
    base: env === 'production' ? 'https://api.cashfree.com/pg' : 'https://sandbox.cashfree.com/pg',
  };
}

export function planConfig() {
  const price = Number(process.env.CLOUD_PLAN_PRICE_INR || 39);
  const days = Number(process.env.CLOUD_PLAN_DAYS || 30);
  return {
    price: Number.isFinite(price) && price > 0 ? price : 39,
    days: Number.isFinite(days) && days > 0 ? days : 30,
  };
}

async function cfFetch(path, { method = 'GET', body } = {}) {
  const cfg = cashfreeConfig();
  const res = await fetch(`${cfg.base}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      'x-client-id': cfg.appId,
      'x-client-secret': cfg.secret,
      'x-api-version': API_VERSION,
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data?.message || `Cashfree request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const createCashfreeOrder = (payload) => cfFetch('/orders', { method: 'POST', body: payload });
export const getCashfreeOrder = (orderId) => cfFetch(`/orders/${encodeURIComponent(orderId)}`);

/** Cashfree webhook signature: base64( HMAC-SHA256( timestamp + rawBody, secretKey ) ). */
export function verifyWebhookSignature(rawBody, timestamp, signature) {
  if (!rawBody || !timestamp || !signature) return false;
  const { secret } = cashfreeConfig();
  const expected = createHmac('sha256', secret).update(`${timestamp}${rawBody}`).digest('base64');
  return safeEqual(expected, signature);
}
