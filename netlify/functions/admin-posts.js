// POST /.netlify/functions/admin-posts
// Body: { action: 'create'|'update'|'delete'|'publish'|'unpublish', ... }
// Same role split as admin-nodes.js: editor+ for create/update/delete,
// admin+ for publish/unpublish.
import { adminDb } from './_lib/firebaseAdmin.js';
import { AuthError } from './_lib/auth.js';
import { requireRole, ForbiddenError } from './_lib/requireRole.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { rateLimit, RateLimitError } from './_lib/rateLimit.js';
import { sha256 } from './_lib/crypto.js';
import { slugify, ensureUniqueFullPath, pathKey } from './_lib/slug.js';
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

const coverSchema = z
  .object({
    url: z.string().url(),
    alt: z.string(),
    source: z.string().nullish(),
    credit: z.string().nullish(),
    creditUrl: z.string().nullish(),
  })
  .nullish();

const baseFields = {
  title: z.string().min(1).max(200),
  bodyMd: z.string().max(200_000).optional(),
  cover: coverSchema,
  metaTitle: z.string().max(60).optional(),
  metaDescription: z.string().max(160).optional(),
  tags: z.array(z.string()).max(15).optional(),
  category: z.string().max(60).optional(),
  scheduledAt: z.string().nullish(),
};
const baseObjectSchema = z.object(baseFields);

const schemas = {
  create: z.object({ action: z.literal('create'), ...baseFields }),
  update: z.object({ action: z.literal('update'), postId: z.string() }).merge(baseObjectSchema.partial()),
  delete: z.object({ action: z.literal('delete'), postId: z.string() }),
  publish: z.object({ action: z.literal('publish'), postId: z.string() }),
  unpublish: z.object({ action: z.literal('unpublish'), postId: z.string() }),
};
const actionSchema = z.object({ action: z.enum(Object.keys(schemas)) });

function wordsPerMinute(md = '') {
  const words = md.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

async function audit(action, postId, byUid, extra = {}) {
  await adminDb.collection('auditLog').add({ type: 'admin-posts', action, postId, byUid, at: new Date().toISOString(), ...extra });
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

  if (['publish', 'unpublish'].includes(action) && !['admin', 'owner'].includes(caller.role)) {
    return forbidden(event, 'Editors cannot publish or unpublish posts — ask an admin.');
  }

  let body;
  try {
    body = parseBody(event, schemas[action]);
  } catch (err) {
    if (err instanceof ValidationError) return unprocessable(event, 'Invalid request body.', err.issues);
    throw err;
  }

  try {
    await rateLimit(event, `admin-posts:${action}`, { limit: 60, windowSeconds: 60 });
  } catch (err) {
    if (err instanceof RateLimitError) return tooManyRequests(event, undefined, err.retryAfterSeconds);
    throw err;
  }

  try {
    switch (action) {
      case 'create': {
        const fullPath = await ensureUniqueFullPath(`blog/${slugify(body.title)}`);
        const slug = fullPath.split('/').pop(); // keeps the URL unique when two titles match
        const now = new Date().toISOString();
        const ref = adminDb.collection('posts').doc();
        const post = {
          title: body.title,
          slug,
          fullPath,
          bodyMd: body.bodyMd || '',
          cover: body.cover || null,
          metaTitle: body.metaTitle || '',
          metaDescription: body.metaDescription || '',
          tags: body.tags || [],
          category: body.category || '',
          scheduledAt: body.scheduledAt || null,
          readingTime: wordsPerMinute(body.bodyMd),
          status: 'draft',
          publishedAt: null,
          updatedAt: now,
          updatedBy: caller.uid,
          contentHash: null,
        };
        await ref.set(post);
        await adminDb.collection('slugs').doc(pathKey(fullPath)).set({ postId: ref.id });
        await audit('create', ref.id, caller.uid, { title: body.title });
        return ok({ id: ref.id, ...post }, event);
      }

      case 'update': {
        const { postId, ...fields } = body;
        const ref = adminDb.collection('posts').doc(postId);
        const snap = await ref.get();
        if (!snap.exists) return badRequest('Post not found.', event);
        const patch = { ...fields, updatedAt: new Date().toISOString(), updatedBy: caller.uid };
        if (fields.bodyMd !== undefined) patch.readingTime = wordsPerMinute(fields.bodyMd);
        await ref.update(patch);
        await audit('update', postId, caller.uid, { fields: Object.keys(fields) });
        return ok({ id: postId, ...snap.data(), ...patch }, event);
      }

      case 'delete': {
        const ref = adminDb.collection('posts').doc(body.postId);
        const snap = await ref.get();
        if (!snap.exists) return badRequest('Post not found.', event);
        await ref.delete();
        await adminDb.collection('slugs').doc(pathKey(snap.data().fullPath)).delete();
        await audit('delete', body.postId, caller.uid);
        return ok({ id: body.postId }, event);
      }

      case 'publish': {
        const ref = adminDb.collection('posts').doc(body.postId);
        const snap = await ref.get();
        if (!snap.exists) return badRequest('Post not found.', event);
        const post = snap.data();
        const problems = [];
        if (!post.cover?.alt) problems.push('Cover image alt text is required before publishing.');
        if (!post.metaTitle || post.metaTitle.length > 60) problems.push('Meta title must be 1-60 characters.');
        if (!post.metaDescription || post.metaDescription.length > 160) problems.push('Meta description must be 1-160 characters.');
        if (!post.bodyMd || post.bodyMd.trim().length < 50) problems.push('Post body is too short to publish.');
        if (problems.length) return unprocessable(event, 'Cannot publish — fix the following first.', { problems });

        const contentHash = sha256(`${post.title}|${post.metaTitle}|${post.metaDescription}|${post.bodyMd}`);
        const now = new Date().toISOString();
        await ref.update({ status: 'published', publishedAt: now, updatedAt: now, updatedBy: caller.uid, contentHash });
        await adminDb.collection('deployQueue').add({ reason: `Published post: ${post.title}`, createdAt: now, deployed: false });
        await audit('publish', body.postId, caller.uid);
        return ok({ id: body.postId, status: 'published', publishedAt: now }, event);
      }

      case 'unpublish': {
        const ref = adminDb.collection('posts').doc(body.postId);
        const snap = await ref.get();
        if (!snap.exists) return badRequest('Post not found.', event);
        const now = new Date().toISOString();
        await ref.update({ status: 'draft', updatedAt: now, updatedBy: caller.uid });
        await adminDb.collection('deployQueue').add({ reason: `Unpublished post: ${snap.data().title}`, createdAt: now, deployed: false });
        await audit('unpublish', body.postId, caller.uid);
        return ok({ id: body.postId, status: 'draft' }, event);
      }

      default:
        return badRequest('Unknown action.', event);
    }
  } catch (err) {
    console.error('admin-posts.js error:', err);
    throw err; // guard() turns this into a readable JSON 500
  }
}

export const handler = guard(handlerImpl, 'admin-posts', { expose: true });
