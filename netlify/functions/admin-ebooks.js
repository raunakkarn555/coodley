// POST /.netlify/functions/admin-ebooks      (OWNER only — it controls pricing + the paid file link)
// Body: { action: 'create'|'update'|'delete'|'publish'|'unpublish'|'getFile', ... }
//
// The public ebook (title, price, SEO fields…) lives in ebooks/{id}. The private
// download link lives in ebookFiles/{id}, which no client can read — it is only
// handed out by ebook-download.js to someone who bought (or claimed) the ebook.
import { adminDb } from './_lib/firebaseAdmin.js';
import { AuthError } from './_lib/auth.js';
import { requireRole, ForbiddenError } from './_lib/requireRole.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { rateLimit, RateLimitError } from './_lib/rateLimit.js';
import { sha256 } from './_lib/crypto.js';
import { slugify, ensureUniqueFullPath, pathKey } from './_lib/slug.js';
import { badRequest, forbidden, methodNotAllowed, ok, tooManyRequests, unauthorized, unprocessable } from './_lib/response.js';
import { guard } from './_lib/guard.js';

const coverSchema = z
  .object({ url: z.string().url(), alt: z.string(), source: z.string().nullish(), credit: z.string().nullish(), creditUrl: z.string().nullish() })
  .nullable()
  .optional();

const faqSchema = z.object({ question: z.string().min(1).max(200), answer: z.string().min(1).max(1000) });
const httpsUrl = z.string().url().max(2000).refine((u) => u.startsWith('https://'), 'Download link must start with https://');

const baseFields = {
  title: z.string().min(1).max(200),
  subtitle: z.string().max(200).optional(),
  author: z.string().max(100).optional(),
  description: z.string().max(300).optional(), // short blurb: store card + fallback
  bodyMd: z.string().max(100_000).optional(), // long description (markdown)
  cover: coverSchema,
  price: z.number().int().min(0).max(100000).optional(), // INR, 0 = free
  compareAtPrice: z.number().int().min(0).max(200000).nullable().optional(), // "MRP" shown struck-through
  cloudDiscountPercent: z.number().int().min(0).max(90).nullable().optional(), // null = site default
  pages: z.number().int().min(0).max(5000).optional(),
  language: z.string().max(40).optional(),
  category: z.string().max(60).optional(),
  tags: z.array(z.string().max(40)).max(15).optional(),
  metaTitle: z.string().max(60).optional(),
  metaDescription: z.string().max(160).optional(),
  faqs: z.array(faqSchema).max(10).optional(),
  downloadUrl: httpsUrl.optional(), // stored separately in ebookFiles/{id}
};
const baseObject = z.object(baseFields);

const schemas = {
  create: z.object({ action: z.literal('create'), title: baseFields.title }),
  update: z.object({ action: z.literal('update'), ebookId: z.string() }).merge(baseObject.partial()),
  delete: z.object({ action: z.literal('delete'), ebookId: z.string() }),
  publish: z.object({ action: z.literal('publish'), ebookId: z.string() }),
  unpublish: z.object({ action: z.literal('unpublish'), ebookId: z.string() }),
  getFile: z.object({ action: z.literal('getFile'), ebookId: z.string() }),
};
const actionSchema = z.object({ action: z.enum(Object.keys(schemas)) });

const audit = (action, ebookId, byUid, extra = {}) =>
  adminDb.collection('auditLog').add({ type: 'admin-ebooks', action, ebookId, byUid, at: new Date().toISOString(), ...extra });

async function handlerImpl(event) {
  if (event.httpMethod !== 'POST') return methodNotAllowed(event, ['POST']);

  let caller;
  try {
    caller = await requireRole(event, ['owner']);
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
    await rateLimit(event, `admin-ebooks:${action}`, { limit: 60, windowSeconds: 60 });
  } catch (err) {
    if (err instanceof RateLimitError) return tooManyRequests(event, undefined, err.retryAfterSeconds);
    throw err;
  }

  switch (action) {
    case 'create': {
      const fullPath = await ensureUniqueFullPath(`ebooks/${slugify(body.title)}`);
      const slug = fullPath.replace(/^ebooks\//, '');
      const now = new Date().toISOString();
      const ref = adminDb.collection('ebooks').doc();
      const ebook = {
        title: body.title,
        slug,
        fullPath,
        subtitle: '',
        author: 'Coodley',
        description: '',
        bodyMd: '',
        cover: null,
        price: 0,
        compareAtPrice: null,
        cloudDiscountPercent: null,
        pages: 0,
        language: 'Hinglish',
        category: '',
        tags: [],
        metaTitle: '',
        metaDescription: '',
        faqs: [],
        hasFile: false,
        status: 'draft',
        publishedAt: null,
        updatedAt: now,
        updatedBy: caller.uid,
      };
      await ref.set(ebook);
      await adminDb.collection('slugs').doc(pathKey(fullPath)).set({ ebookId: ref.id });
      await audit('create', ref.id, caller.uid, { title: body.title });
      return ok({ id: ref.id, ...ebook }, event);
    }

    case 'update': {
      const { ebookId, downloadUrl, ...fields } = body;
      const ref = adminDb.collection('ebooks').doc(ebookId);
      const snap = await ref.get();
      if (!snap.exists) return badRequest('Ebook not found.', event);
      const patch = { ...fields, updatedAt: new Date().toISOString(), updatedBy: caller.uid };
      if (fields.compareAtPrice != null && fields.price != null && fields.compareAtPrice <= fields.price) patch.compareAtPrice = null;
      if (downloadUrl) {
        await adminDb.collection('ebookFiles').doc(ebookId).set({ downloadUrl, updatedAt: patch.updatedAt });
        patch.hasFile = true;
      }
      await ref.update(patch);
      await audit('update', ebookId, caller.uid, { fields: Object.keys(fields), file: !!downloadUrl });
      return ok({ id: ebookId, ...snap.data(), ...patch }, event);
    }

    case 'getFile': {
      const snap = await adminDb.collection('ebookFiles').doc(body.ebookId).get();
      return ok({ downloadUrl: snap.exists ? snap.data().downloadUrl : '' }, event);
    }

    case 'delete': {
      const ref = adminDb.collection('ebooks').doc(body.ebookId);
      const snap = await ref.get();
      if (!snap.exists) return badRequest('Ebook not found.', event);
      await ref.delete();
      await adminDb.collection('ebookFiles').doc(body.ebookId).delete();
      await adminDb.collection('slugs').doc(pathKey(snap.data().fullPath)).delete();
      // Buyers keep their library entry; it simply stops resolving to a downloadable ebook.
      await audit('delete', body.ebookId, caller.uid);
      return ok({ id: body.ebookId }, event);
    }

    case 'publish': {
      const ref = adminDb.collection('ebooks').doc(body.ebookId);
      const snap = await ref.get();
      if (!snap.exists) return badRequest('Ebook not found.', event);
      const e = snap.data();
      const file = await adminDb.collection('ebookFiles').doc(body.ebookId).get();
      const problems = [];
      if (!e.cover?.url) problems.push('Cover image is required.');
      else if (!e.cover.alt) problems.push('Cover image alt text is required before publishing.');
      if (!e.description?.trim()) problems.push('Short description is required (shown on the store card).');
      if (!e.metaTitle || e.metaTitle.length > 60) problems.push('Meta title must be 1-60 characters.');
      if (!e.metaDescription || e.metaDescription.length > 160) problems.push('Meta description must be 1-160 characters.');
      if (!e.bodyMd || e.bodyMd.trim().length < 50) problems.push('Full description is too short to publish.');
      if (!file.exists || !file.data().downloadUrl) problems.push('Add the ebook download link (https) before publishing.');
      if (!Number.isInteger(e.price) || e.price < 0) problems.push('Set a price (0 = free).');
      else if (e.price > 0 && e.price < 10) problems.push('Paid ebooks must cost at least ₹10 (payment gateway minimum).');
      if (problems.length) return unprocessable(event, 'Cannot publish — fix the following first.', { problems });

      const now = new Date().toISOString();
      await ref.update({
        status: 'published',
        publishedAt: e.publishedAt || now,
        updatedAt: now,
        updatedBy: caller.uid,
        contentHash: sha256(`${e.title}|${e.metaTitle}|${e.metaDescription}|${e.bodyMd}|${e.price}`),
      });
      await adminDb.collection('deployQueue').add({ reason: `Published ebook: ${e.title}`, createdAt: now, deployed: false });
      await audit('publish', body.ebookId, caller.uid);
      return ok({ id: body.ebookId, status: 'published' }, event);
    }

    case 'unpublish': {
      const ref = adminDb.collection('ebooks').doc(body.ebookId);
      const snap = await ref.get();
      if (!snap.exists) return badRequest('Ebook not found.', event);
      const now = new Date().toISOString();
      await ref.update({ status: 'draft', updatedAt: now, updatedBy: caller.uid });
      await adminDb.collection('deployQueue').add({ reason: `Unpublished ebook: ${snap.data().title}`, createdAt: now, deployed: false });
      await audit('unpublish', body.ebookId, caller.uid);
      return ok({ id: body.ebookId, status: 'draft' }, event);
    }

    default:
      return badRequest('Unknown action.', event);
  }
}

export const handler = guard(handlerImpl, 'admin-ebooks', { expose: true });
