// POST /.netlify/functions/admin-image-links
// Body: { action: 'save'|'list'|'search'|'delete'|'check' }
// editor+ for save/list/search/delete. `check` (batch HEAD re-validation
// of saved links) is editor+ too — it's read-heavy but not destructive.
import { adminDb } from './_lib/firebaseAdmin.js';
import { AuthError } from './_lib/auth.js';
import { requireRole, ForbiddenError } from './_lib/requireRole.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { rateLimit, RateLimitError } from './_lib/rateLimit.js';
import { validateImageUrl, ImageValidationError } from './_lib/imageValidate.js';
import {
  badRequest,
  forbidden,
  methodNotAllowed,
  ok,
  serverError,
  tooManyRequests,
  unauthorized,
  unprocessable,
} from './_lib/response.js';
import { guard } from './_lib/guard.js';

const CHECK_BATCH_SIZE = 25;

const schemas = {
  save: z.object({
    action: z.literal('save'),
    url: z.string().url(),
    alt: z.string().min(1, 'Alt text is required.'),
    source: z.string().optional(),
    credit: z.string().optional(),
    creditUrl: z.string().optional(),
    width: z.number().optional(),
    height: z.number().optional(),
  }),
  list: z.object({ action: z.literal('list'), cursor: z.string().optional(), limit: z.number().min(1).max(100).optional() }),
  search: z.object({ action: z.literal('search'), query: z.string().min(1) }),
  delete: z.object({ action: z.literal('delete'), id: z.string() }),
  check: z.object({ action: z.literal('check'), cursor: z.string().optional() }),
};
const actionSchema = z.object({ action: z.enum(Object.keys(schemas)) });

async function getExtraAllowedHosts() {
  const snap = await adminDb.collection('siteSettings').doc('imageHosts').get();
  return snap.exists ? snap.data().extraHosts || [] : [];
}

async function audit(action, byUid, extra = {}) {
  await adminDb.collection('auditLog').add({ type: 'admin-image-links', action, byUid, at: new Date().toISOString(), ...extra });
}

async function handlerImpl(event) {
  if (event.httpMethod !== 'POST') return methodNotAllowed(event, ['POST']);

  let caller;
  try {
    caller = await requireRole(event, ['editor']);
  } catch (err) {
    if (err instanceof AuthError) return unauthorized(event, err.message);
    if (err instanceof ForbiddenError) return forbidden(event, err.message);
    throw err;
  }

  let action;
  try {
    ({ action } = parseBody(event, actionSchema.passthrough()));
  } catch (err) {
    if (err instanceof ValidationError) return unprocessable(event, 'Unknown or missing action.', err.issues);
    throw err;
  }

  let body;
  try {
    body = parseBody(event, schemas[action]);
  } catch (err) {
    if (err instanceof ValidationError) return unprocessable(event, 'Invalid request body.', err.issues);
    throw err;
  }

  try {
    await rateLimit(event, `admin-image-links:${action}`, { limit: action === 'check' ? 6 : 60, windowSeconds: 60 });
  } catch (err) {
    if (err instanceof RateLimitError) return tooManyRequests(event, undefined, err.retryAfterSeconds);
    throw err;
  }

  try {
    switch (action) {
      case 'save': {
        const extraHosts = await getExtraAllowedHosts();
        let validated;
        try {
          validated = await validateImageUrl(body.url, { extraAllowedHosts: extraHosts });
        } catch (err) {
          if (err instanceof ImageValidationError) return unprocessable(event, err.message, { hint: err.hint });
          throw err;
        }
        const now = new Date().toISOString();
        const ref = adminDb.collection('imageLinks').doc();
        const link = {
          url: validated.finalUrl,
          alt: body.alt,
          source: body.source || validated.host,
          credit: body.credit || '',
          creditUrl: body.creditUrl || '',
          width: body.width || null,
          height: body.height || null,
          contentType: validated.contentType,
          lastCheckedAt: now,
          ok: true,
          createdAt: now,
          createdBy: caller.uid,
        };
        await ref.set(link);
        await audit('save', caller.uid, { id: ref.id, url: link.url });
        return ok({ id: ref.id, ...link }, event);
      }

      case 'list': {
        const limit = body.limit || 30;
        let query = adminDb.collection('imageLinks').orderBy('createdAt', 'desc').limit(limit);
        if (body.cursor) {
          const cursorSnap = await adminDb.collection('imageLinks').doc(body.cursor).get();
          if (cursorSnap.exists) query = query.startAfter(cursorSnap);
        }
        const snap = await query.get();
        const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        return ok({ items, nextCursor: items.length === limit ? items[items.length - 1].id : null }, event);
      }

      case 'search': {
        // Firestore has no full-text search; this does a simple
        // prefix-range query on `alt` (lowercased at save time would be
        // ideal — kept simple here: case-sensitive prefix match) plus a
        // client-side-friendly small result set. Good enough for a
        // personal/small-team image library; swap for Algolia/Typesense
        // later if the library grows large.
        const q = body.query;
        const snap = await adminDb
          .collection('imageLinks')
          .orderBy('alt')
          .startAt(q)
          .endAt(`${q}\uf8ff`)
          .limit(30)
          .get();
        return ok({ items: snap.docs.map((d) => ({ id: d.id, ...d.data() })) }, event);
      }

      case 'delete': {
        const ref = adminDb.collection('imageLinks').doc(body.id);
        const snap = await ref.get();
        if (!snap.exists) return badRequest('Image link not found.', event);
        await ref.delete();
        await audit('delete', caller.uid, { id: body.id });
        return ok({ id: body.id }, event);
      }

      case 'check': {
        // Quota-friendly batch broken-link checker: one page of up to 25
        // links per call, paged via `cursor` (a doc id) so a large
        // library never times out a single Function invocation. The
        // admin UI calls this repeatedly, showing progress, until
        // `nextCursor` comes back null.
        let query = adminDb.collection('imageLinks').orderBy('__name__').limit(CHECK_BATCH_SIZE);
        if (body.cursor) {
          const cursorSnap = await adminDb.collection('imageLinks').doc(body.cursor).get();
          if (cursorSnap.exists) query = query.startAfter(cursorSnap);
        }
        const snap = await query.get();
        const extraHosts = await getExtraAllowedHosts();
        const results = [];
        for (const d of snap.docs) {
          const link = d.data();
          let okResult = true;
          let error = null;
          try {
            await validateImageUrl(link.url, { extraAllowedHosts: extraHosts });
          } catch (err) {
            okResult = false;
            error = err instanceof ImageValidationError ? err.message : 'Check failed.';
          }
          await d.ref.update({ ok: okResult, lastCheckedAt: new Date().toISOString(), lastError: error });
          results.push({ id: d.id, ok: okResult, error });
        }
        const nextCursor = snap.docs.length === CHECK_BATCH_SIZE ? snap.docs[snap.docs.length - 1].id : null;
        await audit('check', caller.uid, { checked: results.length, broken: results.filter((r) => !r.ok).length });
        return ok({ results, nextCursor }, event);
      }

      default:
        return badRequest('Unknown action.', event);
    }
  } catch (err) {
    console.error('admin-image-links.js error:', err);
    throw err; // guard() turns this into a readable JSON 500
  }
}

export const handler = guard(handlerImpl, 'admin-image-links', { expose: true });
