// POST /.netlify/functions/admin-settings
// Body: { action: 'get'|'update', key?, data? }
// `general` key: siteName, tagline, socials{}, announcement{enabled,text,tone}, featuredTracks[]
// `imageHosts` key: { extraHosts: string[] } — the ONLY client-editable
// addition to the image host allow-list; the hard-coded list in
// src/config/imageHosts.js can never be narrowed from here.
import { adminDb } from './_lib/firebaseAdmin.js';
import { AuthError } from './_lib/auth.js';
import { requireRole, ForbiddenError } from './_lib/requireRole.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { badRequest, forbidden, methodNotAllowed, ok, serverError, unauthorized, unprocessable } from './_lib/response.js';
import { guard } from './_lib/guard.js';

const KEYS = ['general', 'imageHosts'];

const generalSchema = z.object({
  siteName: z.string().max(60).optional(),
  tagline: z.string().max(200).optional(),
  socials: z.record(z.string().url().or(z.literal(''))).optional(),
  announcement: z.object({ enabled: z.boolean(), text: z.string().max(200), tone: z.enum(['info', 'amber', 'accent']).optional() }).optional(),
  featuredTracks: z.array(z.string()).max(10).optional(),
});

const imageHostsSchema = z.object({
  extraHosts: z.array(z.string().regex(/^[a-z0-9.-]+\.[a-z]{2,}$/i, 'Must be a bare hostname, e.g. cdn.example.com')).max(20),
});

const schema = z.object({
  action: z.enum(['get', 'update']),
  key: z.enum(KEYS).optional(),
  data: z.record(z.any()).optional(),
});

async function audit(action, byUid, extra = {}) {
  await adminDb.collection('auditLog').add({ type: 'admin-settings', action, byUid, at: new Date().toISOString(), ...extra });
}

async function handlerImpl(event) {
  if (event.httpMethod !== 'POST') return methodNotAllowed(event, ['POST']);

  let caller;
  try {
    caller = await requireRole(event, ['editor']); // read-only for editors, write gated below
  } catch (err) {
    if (err instanceof AuthError) return unauthorized(event, err.message);
    if (err instanceof ForbiddenError) return forbidden(event, err.message);
    throw err;
  }

  let body;
  try {
    body = parseBody(event, schema);
  } catch (err) {
    if (err instanceof ValidationError) return unprocessable(event, 'Invalid request body.', err.issues);
    throw err;
  }

  if (body.action === 'update' && !['admin', 'owner'].includes(caller.role)) {
    return forbidden(event, 'Only admins and owners can change site settings.');
  }

  try {
    if (body.action === 'get') {
      if (body.key) {
        const snap = await adminDb.collection('siteSettings').doc(body.key).get();
        return ok({ key: body.key, data: snap.exists ? snap.data() : {} }, event);
      }
      const snap = await adminDb.collection('siteSettings').get();
      const all = {};
      snap.docs.forEach((d) => {
        all[d.id] = d.data();
      });
      return ok(all, event);
    }

    if (body.action === 'update') {
      if (!body.key) return badRequest('`key` is required for update.', event);
      const validator = body.key === 'general' ? generalSchema : imageHostsSchema;
      const parsed = validator.safeParse(body.data || {});
      if (!parsed.success) return unprocessable(event, 'Invalid settings payload.', parsed.error.flatten());
      await adminDb.collection('siteSettings').doc(body.key).set(parsed.data, { merge: true });
      await audit('update', caller.uid, { key: body.key });
      return ok({ key: body.key, data: parsed.data }, event);
    }

    return badRequest('Unknown action.', event);
  } catch (err) {
    console.error('admin-settings.js error:', err);
    throw err; // guard() turns this into a readable JSON 500
  }
}

export const handler = guard(handlerImpl, 'admin-settings', { expose: true });
