// Coodley — CORS: only the site's own origin may call these functions
// from a browser. Server-to-server calls (webhooks, etc.) don't send an
// Origin header and aren't affected by CORS at all.
const SITE_URL = process.env.SITE_URL || process.env.URL || 'https://coodley.in';

function allowedOrigin(event) {
  const origin = event?.headers?.origin || event?.headers?.Origin;
  if (!origin) return null;
  // Allow the configured production origin, plus localhost during dev.
  const allowed = [SITE_URL, 'http://localhost:5173', 'http://localhost:4173'];
  return allowed.includes(origin) ? origin : null;
}

export function corsHeaders(event) {
  const origin = allowedOrigin(event);
  return {
    'Access-Control-Allow-Origin': origin || SITE_URL,
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
    Vary: 'Origin',
  };
}

/** Call at the top of a handler; returns a 204 response for OPTIONS preflight, else null. */
export function handlePreflight(event) {
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: corsHeaders(event), body: '' };
  }
  return null;
}
