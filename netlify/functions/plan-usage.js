// GET /.netlify/functions/plan-usage   (auth required)
// → { cloud, resetsInSeconds, items: [{ feature, label, used, limit }] }
// Powers the usage meters on Dashboard → Plan & Billing.
import { requireUser, AuthError } from './_lib/auth.js';
import { handlePreflight } from './_lib/cors.js';
import { getUsage } from './_lib/quota.js';
import { methodNotAllowed, ok, unauthorized } from './_lib/response.js';
import { guard } from './_lib/guard.js';

async function handlerImpl(event) {
  const preflight = handlePreflight(event);
  if (preflight) return preflight;
  if (event.httpMethod !== 'GET') return methodNotAllowed(event, ['GET', 'OPTIONS']);
  let user;
  try {
    user = await requireUser(event);
  } catch (err) {
    if (err instanceof AuthError) return unauthorized(event, err.message);
    throw err;
  }
  return ok(await getUsage(user.uid), event);
}

export const handler = guard(handlerImpl, 'plan-usage');
