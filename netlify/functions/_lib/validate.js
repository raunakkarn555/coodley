// Coodley — zod-based request body validation for Netlify Functions.
import { z } from 'zod';

export class ValidationError extends Error {
  constructor(issues) {
    super('Validation failed.');
    this.issues = issues;
  }
}

/**
 * Parses `event.body` as JSON, then validates it against `schema`.
 * Throws ValidationError (with zod's flattened issues) on failure —
 * callers should catch it and respond with `unprocessable(event, ..., err.issues)`.
 */
export function parseBody(event, schema) {
  let raw;
  try {
    raw = event.body ? JSON.parse(event.body) : {};
  } catch {
    throw new ValidationError({ formErrors: ['Body is not valid JSON.'], fieldErrors: {} });
  }
  const result = schema.safeParse(raw);
  if (!result.success) {
    throw new ValidationError(result.error.flatten());
  }
  return result.data;
}

export { z };
