// Coodley — last line of defence for every Netlify Function.
//
// Any error that escapes a handler (missing env var, Firestore error such as
// a missing index, a bug) used to bubble up to Netlify, which answers with an
// opaque "502 Bad Gateway". guard() turns it into a normal JSON 500 that the
// admin UI can show, and logs the real error to the Netlify function log.
import { corsHeaders } from './cors.js';

function describe(err) {
  const msg = String(err?.message || err || '');
  if (/FIREBASE_(PROJECT_ID|CLIENT_EMAIL|PRIVATE_KEY)/.test(msg)) {
    return 'Server config missing: Netlify env vars FIREBASE_PROJECT_ID / FIREBASE_CLIENT_EMAIL / FIREBASE_PRIVATE_KEY must be set.';
  }
  if (/requires an index|FAILED_PRECONDITION/i.test(msg) || err?.code === 9) {
    return 'Firestore index missing — `firebase deploy --only firestore:indexes` should be run.';
  }
  if (/PERMISSION_DENIED|Missing or insufficient permissions/i.test(msg) || err?.code === 7) {
    return 'Firestore permission denied — service-account key / check the project.';
  }
  if (/RESOURCE_EXHAUSTED|quota/i.test(msg) || err?.code === 8) {
    return 'The Firestore free quota is used up. Please try again later.';
  }
  return null;
}

/**
 * @param {(event: object, context?: object) => Promise<object>} fn
 * @param {string} name function name (for logs)
 * @param {{ expose?: boolean }} [opts] expose = include the raw error text in the response (staff-only endpoints)
 */
export function guard(fn, name = 'function', opts = {}) {
  return async (event, context) => {
    try {
      return await fn(event, context);
    } catch (err) {
      console.error(`[${name}] unhandled error:`, err);
      const friendly = describe(err);
      const detail = friendly || (opts.expose ? String(err?.message || 'Unknown error').slice(0, 300) : 'Something went wrong. Please try again.');
      return {
        statusCode: 500,
        headers: { 'Content-Type': 'application/json', ...corsHeaders(event) },
        body: JSON.stringify({ ok: false, error: detail }),
      };
    }
  };
}
