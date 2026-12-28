// Coodley — consistent Netlify Function JSON responses.
import { corsHeaders } from './cors.js';

export function json(statusCode, body, event, extraHeaders = {}) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders(event),
      ...extraHeaders,
    },
    body: JSON.stringify(body),
  };
}

export function ok(data, event, status = 200) {
  return json(status, { ok: true, data }, event);
}

export function created(data, event) {
  return ok(data, event, 201);
}

export function badRequest(message, event, details) {
  return json(400, { ok: false, error: message, details }, event);
}

export function unauthorized(event, message = 'Missing or invalid authentication token.') {
  return json(401, { ok: false, error: message }, event);
}

export function forbidden(event, message = 'You do not have permission to do this.') {
  return json(403, { ok: false, error: message }, event);
}

export function notFound(event, message = 'Not found.') {
  return json(404, { ok: false, error: message }, event);
}

export function methodNotAllowed(event, allowed = []) {
  return json(405, { ok: false, error: 'Method not allowed.' }, event, {
    Allow: allowed.join(', '),
  });
}

export function unprocessable(event, message = 'Validation failed.', details) {
  return json(422, { ok: false, error: message, details }, event);
}

export function tooManyRequests(event, message = 'Too many requests. Please slow down.', retryAfterSeconds) {
  return json(429, { ok: false, error: message }, event, {
    ...(retryAfterSeconds ? { 'Retry-After': String(retryAfterSeconds) } : {}),
  });
}

export function serverError(event, message = 'Something went wrong. Please try again.') {
  return json(500, { ok: false, error: message }, event);
}
