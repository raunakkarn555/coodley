// POST /.netlify/functions/submit-project
// Any signed-in user. Always creates with status:'pending' — only
// admin-projects.js (admin+) can approve/reject.
import { adminDb } from './_lib/firebaseAdmin.js';
import { requireUser, AuthError } from './_lib/auth.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { rateLimit, RateLimitError } from './_lib/rateLimit.js';
import { validateImageUrl, ImageValidationError } from './_lib/imageValidate.js';
import { methodNotAllowed, ok, serverError, tooManyRequests, unauthorized, unprocessable } from './_lib/response.js';
import { guard } from './_lib/guard.js';
import { consumeQuota, QuotaError, quotaResponse } from './_lib/quota.js';

const schema = z.object({
  title: z.string().min(1).max(120),
  description: z.string().min(10).max(1000),
  projectUrl: z.string().url(),
  repoUrl: z.string().url().optional().or(z.literal('')),
  imageUrl: z.string().url().optional().or(z.literal('')),
});

async function handlerImpl(event) {
  if (event.httpMethod !== 'POST') return methodNotAllowed(event, ['POST']);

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
    await rateLimit(event, 'submit-project', { limit: 5, windowSeconds: 3600 });
  } catch (err) {
    if (err instanceof RateLimitError) return tooManyRequests(event, 'Too many submissions. Try again in an hour.', err.retryAfterSeconds);
    throw err;
  }

  try {
    await consumeQuota(user.uid, 'projectSubmit');
  } catch (err) {
    if (err instanceof QuotaError) return quotaResponse(event, err);
    throw err;
  }

  try {
    let imageUrl = null;
    if (body.imageUrl) {
      try {
        const validated = await validateImageUrl(body.imageUrl);
        imageUrl = validated.finalUrl;
      } catch (err) {
        if (err instanceof ImageValidationError) return unprocessable(event, err.message, { hint: err.hint });
        throw err;
      }
    }

    const now = new Date().toISOString();
    const ref = adminDb.collection('projects').doc();
    const project = {
      uid: user.uid,
      byEmail: user.email,
      title: body.title,
      description: body.description,
      projectUrl: body.projectUrl,
      repoUrl: body.repoUrl || '',
      imageUrl,
      status: 'pending',
      createdAt: now,
    };
    await ref.set(project);

    return ok({ id: ref.id, ...project }, event);
  } catch (err) {
    console.error('submit-project.js error:', err);
    return serverError(event);
  }
}

export const handler = guard(handlerImpl, 'submit-project');
