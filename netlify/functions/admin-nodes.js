// POST /.netlify/functions/admin-nodes
// Body: { action, ...actionFields }
//
// actions: create, update, rename, reorder, move, duplicate, archive,
//          restore, delete, publish, unpublish
//
// Roles: editor+ for create/update/rename/reorder/move/duplicate/archive/restore.
// admin+ only for publish/unpublish/delete (spec: "Editor publish nahi kar sakta").
import { adminDb } from './_lib/firebaseAdmin.js';
import { AuthError } from './_lib/auth.js';
import { requireRole, ForbiddenError } from './_lib/requireRole.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { rateLimit, RateLimitError } from './_lib/rateLimit.js';
import { sha256 } from './_lib/crypto.js';
import { slugify, buildFullPath, ensureUniqueFullPath, pathKey } from './_lib/slug.js';
import { upsertTreeNodes, removeTreeNodes, getDescendants, recomputeSubtreePaths } from './_lib/tree.js';
import { betweenOrder, lastOrder } from './_lib/order.js';
import { commitInChunks } from './_lib/batch.js';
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

const NODE_TYPES = ['track', 'module', 'phase', 'chapter', 'lesson'];

const bannerSchema = z
  .object({
    url: z.string().url(),
    alt: z.string(),
    width: z.number().nullish(),
    height: z.number().nullish(),
    source: z.string().nullish(),
    credit: z.string().nullish(),
    creditUrl: z.string().nullish(),
  })
  .partial({ alt: true })
  .nullish();

const baseFields = {
  title: z.string().min(1).max(200),
  description: z.string().max(500).optional(),
  banner: bannerSchema,
  metaTitle: z.string().max(60).optional(),
  metaDescription: z.string().max(160).optional(),
  canonicalUrl: z.string().url().optional().or(z.literal('')),
  ogImage: bannerSchema,
  keywords: z.array(z.string()).max(20).optional(),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']).nullish(),
  estMinutes: z.number().min(0).max(10000).nullish(),
  access: z.enum(['free', 'paid']).optional(),
};

const baseObjectSchema = z.object(baseFields);

const schemas = {
  create: z.object({
    action: z.literal('create'),
    parentId: z.string().nullable(),
    nodeType: z.enum(NODE_TYPES),
    ...baseFields,
  }),
  update: z
    .object({ action: z.literal('update'), nodeId: z.string() })
    .merge(baseObjectSchema.partial()),
  rename: z.object({ action: z.literal('rename'), nodeId: z.string(), title: z.string().min(1).max(200) }),
  reorder: z.object({ action: z.literal('reorder'), nodeId: z.string(), beforeId: z.string().nullable().optional(), afterId: z.string().nullable().optional() }),
  move: z.object({ action: z.literal('move'), nodeId: z.string(), newParentId: z.string().nullable() }),
  duplicate: z.object({ action: z.literal('duplicate'), nodeId: z.string() }),
  archive: z.object({ action: z.literal('archive'), nodeId: z.string() }),
  restore: z.object({ action: z.literal('restore'), nodeId: z.string() }),
  delete: z.object({ action: z.literal('delete'), nodeId: z.string() }),
  publish: z.object({ action: z.literal('publish'), nodeId: z.string() }),
  unpublish: z.object({ action: z.literal('unpublish'), nodeId: z.string() }),
  saveBody: z.object({
    action: z.literal('saveBody'),
    nodeId: z.string(),
    bodyMd: z.string().max(300_000),
    resources: z.array(z.object({ label: z.string(), url: z.string().url() })).max(50).optional(),
  }),
};

const actionSchema = z.object({ action: z.enum(Object.keys(schemas)) });

async function audit(action, nodeId, byUid, extra = {}) {
  await adminDb.collection('auditLog').add({ type: 'admin-nodes', action, nodeId, byUid, at: new Date().toISOString(), ...extra });
}

async function queueDeploy(reason) {
  await adminDb.collection('deployQueue').add({ reason, createdAt: new Date().toISOString(), deployed: false });
}

async function getNode(nodeId) {
  const snap = await adminDb.collection('nodes').doc(nodeId).get();
  if (!snap.exists) return null;
  return { id: nodeId, ref: snap.ref, ...snap.data() };
}

async function getSiblingOrders(parentId, excludeId) {
  const snap = await adminDb.collection('nodes').where('parentId', '==', parentId).get();
  return snap.docs.filter((d) => d.id !== excludeId).map((d) => d.data().order ?? 0);
}

function computeContentHash(node, bodyMd = '') {
  return sha256(`${node.title}|${node.metaTitle || ''}|${node.metaDescription || ''}|${bodyMd}`);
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

  // publish / unpublish / delete require admin+ (editor can create/edit drafts but not publish or hard-delete)
  if (['publish', 'unpublish', 'delete'].includes(action) && !['admin', 'owner'].includes(caller.role)) {
    return forbidden(event, 'Editors cannot publish, unpublish, or delete nodes — ask an admin.');
  }

  let body;
  try {
    body = parseBody(event, schemas[action]);
  } catch (err) {
    if (err instanceof ValidationError) return unprocessable(event, 'Invalid request body.', err.issues);
    throw err;
  }

  try {
    await rateLimit(event, `admin-nodes:${action}`, { limit: 60, windowSeconds: 60 });
  } catch (err) {
    if (err instanceof RateLimitError) return tooManyRequests(event, undefined, err.retryAfterSeconds);
    throw err;
  }

  try {
    switch (action) {
      case 'create': {
        const { parentId, nodeType, ...fields } = body;
        let ancestors = [];
        let ancestorSlugs = [];
        if (parentId) {
          const parent = await getNode(parentId);
          if (!parent) return badRequest('Parent node not found.', event);
          ancestors = [...(parent.ancestors || []), parentId];
          ancestorSlugs = [...(parent.ancestorSlugs || []), parent.slug];
        }
        const fullPath = await ensureUniqueFullPath(buildFullPath(ancestorSlugs, slugify(fields.title)));
        const slug = fullPath.split('/').pop();
        const siblingOrders = await getSiblingOrders(parentId ?? null, null);
        const now = new Date().toISOString();
        const ref = adminDb.collection('nodes').doc();
        const node = {
          parentId: parentId ?? null,
          nodeType,
          title: fields.title,
          slug,
          fullPath,
          ancestors,
          ancestorSlugs,
          order: lastOrder(siblingOrders),
          description: fields.description || '',
          banner: fields.banner || null,
          metaTitle: fields.metaTitle || '',
          metaDescription: fields.metaDescription || '',
          canonicalUrl: fields.canonicalUrl || '',
          ogImage: fields.ogImage || null,
          keywords: fields.keywords || [],
          difficulty: fields.difficulty || null,
          estMinutes: fields.estMinutes ?? null,
          access: fields.access || 'free',
          status: 'draft',
          publishedAt: null,
          updatedAt: now,
          updatedBy: caller.uid,
          contentHash: null,
        };
        await ref.set(node);
        await adminDb.collection('slugs').doc(pathKey(fullPath)).set({ nodeId: ref.id });
        await upsertTreeNodes([{ id: ref.id, ...node }]);
        await audit('create', ref.id, caller.uid, { title: fields.title });
        return ok({ id: ref.id, ...node }, event);
      }

      case 'update': {
        const { nodeId, ...fields } = body;
        const node = await getNode(nodeId);
        if (!node) return badRequest('Node not found.', event);
        const patch = { ...fields, updatedAt: new Date().toISOString(), updatedBy: caller.uid };
        await node.ref.update(patch);
        await audit('update', nodeId, caller.uid, { fields: Object.keys(fields) });
        return ok({ id: nodeId, ...node, ...patch }, event);
      }

      case 'rename': {
        const { nodeId, title } = body;
        const node = await getNode(nodeId);
        if (!node) return badRequest('Node not found.', event);
        const newSlug = slugify(title);
        const newFullPath = await ensureUniqueFullPath(
          buildFullPath(node.ancestorSlugs || [], newSlug),
          { excludeNodeId: nodeId },
        );
        const oldFullPath = node.fullPath;
        await node.ref.update({ title, slug: newFullPath.split('/').pop(), fullPath: newFullPath, updatedAt: new Date().toISOString(), updatedBy: caller.uid });
        if (oldFullPath && oldFullPath !== newFullPath) {
          await adminDb.collection('redirects').doc(pathKey(oldFullPath)).set({ to: newFullPath, createdAt: new Date().toISOString() });
          await adminDb.collection('slugs').doc(pathKey(oldFullPath)).delete();
        }
        await adminDb.collection('slugs').doc(pathKey(newFullPath)).set({ nodeId });
        const { changed } = await recomputeSubtreePaths(nodeId);
        await Promise.all(
          changed
            .filter((c) => c.id !== nodeId) // nodeId's own redirect already written above
            .map((c) => adminDb.collection('redirects').doc(pathKey(c.oldFullPath)).set({ to: c.fullPath, createdAt: new Date().toISOString() })),
        );
        await upsertTreeNodes([{ id: nodeId, ...node, title, slug: newFullPath.split('/').pop() }]);
        await audit('rename', nodeId, caller.uid, { from: node.title, to: title });
        return ok({ id: nodeId, title, slug: newFullPath.split('/').pop(), fullPath: newFullPath }, event);
      }

      case 'reorder': {
        const { nodeId, beforeId, afterId } = body;
        const node = await getNode(nodeId);
        if (!node) return badRequest('Node not found.', event);
        const siblingOrders = await getSiblingOrders(node.parentId, nodeId);
        const beforeOrder = beforeId ? (await getNode(beforeId))?.order : null;
        const afterOrder = afterId ? (await getNode(afterId))?.order : null;
        const order = beforeOrder != null || afterOrder != null
          ? betweenOrder(beforeOrder, afterOrder)
          : betweenOrder(null, siblingOrders[0] ?? null);
        await node.ref.update({ order, updatedAt: new Date().toISOString(), updatedBy: caller.uid });
        await upsertTreeNodes([{ id: nodeId, ...node, order }]);
        await audit('reorder', nodeId, caller.uid, { order });
        return ok({ id: nodeId, order }, event);
      }

      case 'move': {
        const { nodeId, newParentId } = body;
        if (newParentId === nodeId) return badRequest('A node cannot be moved into itself.', event);
        const node = await getNode(nodeId);
        if (!node) return badRequest('Node not found.', event);
        if (newParentId) {
          const newParent = await getNode(newParentId);
          if (!newParent) return badRequest('Target parent not found.', event);
          if ((newParent.ancestors || []).includes(nodeId)) {
            return badRequest('Cannot move a node into one of its own descendants.', event);
          }
        }
        const siblingOrders = await getSiblingOrders(newParentId ?? null, nodeId);
        const order = lastOrder(siblingOrders);
        await node.ref.update({ order });
        const { changed } = await recomputeSubtreePaths(nodeId, { newParentId: newParentId ?? null });
        await Promise.all(
          changed.map((c) =>
            adminDb.collection('redirects').doc(pathKey(c.oldFullPath)).set({ to: c.fullPath, createdAt: new Date().toISOString() }),
          ),
        );
        const refreshed = await getNode(nodeId);
        await upsertTreeNodes([{ id: nodeId, ...refreshed }]);
        await audit('move', nodeId, caller.uid, { newParentId, movedDescendants: changed.length });
        return ok({ id: nodeId, movedDescendants: changed.length }, event);
      }

      case 'duplicate': {
        const node = await getNode(body.nodeId);
        if (!node) return badRequest('Node not found.', event);
        const title = `${node.title} (Copy)`;
        const fullPath = await ensureUniqueFullPath(buildFullPath(node.ancestorSlugs || [], slugify(title)));
        const slug = fullPath.split('/').pop();
        const siblingOrders = await getSiblingOrders(node.parentId, null);
        const ref = adminDb.collection('nodes').doc();
        const now = new Date().toISOString();
        const copy = {
          ...node,
          id: undefined,
          ref: undefined,
          title,
          slug,
          fullPath,
          order: lastOrder(siblingOrders),
          status: 'draft',
          publishedAt: null,
          updatedAt: now,
          updatedBy: caller.uid,
        };
        delete copy.id;
        delete copy.ref;
        await ref.set(copy);
        await adminDb.collection('slugs').doc(pathKey(fullPath)).set({ nodeId: ref.id });
        // Duplicate the lesson body too, if this is a lesson.
        const bodySnap = await adminDb.collection('lessonBodies').doc(node.id).get();
        if (bodySnap.exists) {
          await adminDb.collection('lessonBodies').doc(ref.id).set(bodySnap.data());
        }
        await upsertTreeNodes([{ id: ref.id, ...copy }]);
        await audit('duplicate', ref.id, caller.uid, { fromNodeId: node.id });
        return ok({ id: ref.id, ...copy }, event);
      }

      case 'archive': {
        const node = await getNode(body.nodeId);
        if (!node) return badRequest('Node not found.', event);
        const descendants = await getDescendants(body.nodeId);
        const ops = [node, ...descendants].map((n) => ({
          ref: adminDb.collection('nodes').doc(n.id),
          data: { status: 'archived', updatedAt: new Date().toISOString(), updatedBy: caller.uid },
        }));
        await commitInChunks(ops);
        await upsertTreeNodes(ops.map((o) => ({ id: o.ref.id, status: 'archived' })));
        await audit('archive', body.nodeId, caller.uid, { affectedCount: ops.length });
        return ok({ id: body.nodeId, affectedCount: ops.length }, event);
      }

      case 'restore': {
        const node = await getNode(body.nodeId);
        if (!node) return badRequest('Node not found.', event);
        await node.ref.update({ status: 'draft', updatedAt: new Date().toISOString(), updatedBy: caller.uid });
        await upsertTreeNodes([{ id: body.nodeId, ...node, status: 'draft' }]);
        await audit('restore', body.nodeId, caller.uid);
        return ok({ id: body.nodeId, status: 'draft' }, event);
      }

      case 'delete': {
        const node = await getNode(body.nodeId);
        if (!node) return badRequest('Node not found.', event);
        const descendants = await getDescendants(body.nodeId);
        const allIds = [body.nodeId, ...descendants.map((d) => d.id)];
        const ops = allIds.flatMap((id) => [
          { ref: adminDb.collection('nodes').doc(id), op: 'delete' },
          { ref: adminDb.collection('lessonBodies').doc(id), op: 'delete' },
        ]);
        await commitInChunks(ops);
        await adminDb.collection('slugs').doc(pathKey(node.fullPath)).delete();
        await removeTreeNodes(allIds);
        await audit('delete', body.nodeId, caller.uid, { affectedCount: allIds.length });
        return ok({ id: body.nodeId, deletedCount: allIds.length }, event);
      }

      case 'publish': {
        const node = await getNode(body.nodeId);
        if (!node) return badRequest('Node not found.', event);

        // ── Server-enforced publish rules (spec §10) ──
        const problems = [];
        if (!node.banner?.alt) problems.push('Banner alt text is required before publishing.');
        if (!node.metaTitle || node.metaTitle.length > 60) problems.push('Meta title must be 1-60 characters.');
        if (!node.metaDescription || node.metaDescription.length > 160) problems.push('Meta description must be 1-160 characters.');
        if (!node.slug || !node.fullPath) problems.push('Node must have a valid slug.');
        if (node.banner?.url) {
          try {
            new URL(node.banner.url);
          } catch {
            problems.push('Banner image URL is invalid.');
          }
        }
        if (problems.length) return unprocessable(event, 'Cannot publish — fix the following first.', { problems });

        const bodySnap = await adminDb.collection('lessonBodies').doc(body.nodeId).get();
        const contentHash = computeContentHash(node, bodySnap.exists ? bodySnap.data().bodyMd : '');
        const now = new Date().toISOString();
        await node.ref.update({ status: 'published', publishedAt: now, updatedAt: now, updatedBy: caller.uid, contentHash });
        await upsertTreeNodes([{ id: body.nodeId, ...node, status: 'published' }]);
        await queueDeploy(`Published: ${node.title}`);
        await audit('publish', body.nodeId, caller.uid);
        return ok({ id: body.nodeId, status: 'published', publishedAt: now }, event);
      }

      case 'unpublish': {
        const node = await getNode(body.nodeId);
        if (!node) return badRequest('Node not found.', event);
        await node.ref.update({ status: 'draft', updatedAt: new Date().toISOString(), updatedBy: caller.uid });
        await upsertTreeNodes([{ id: body.nodeId, ...node, status: 'draft' }]);
        await queueDeploy(`Unpublished: ${node.title}`);
        await audit('unpublish', body.nodeId, caller.uid);
        return ok({ id: body.nodeId, status: 'draft' }, event);
      }

      case 'saveBody': {
        const { nodeId, bodyMd, resources } = body;
        const node = await getNode(nodeId);
        if (!node) return badRequest('Node not found.', event);
        const now = new Date().toISOString();
        await adminDb.collection('lessonBodies').doc(nodeId).set({ bodyMd, resources: resources || [], updatedAt: now, updatedBy: caller.uid });
        await node.ref.update({ updatedAt: now, updatedBy: caller.uid });
        // Not audited individually — autosave fires frequently (debounced
        // client-side, but still every few seconds during active
        // editing). auditLog already records the meaningful lifecycle
        // events (create/publish/etc); logging every autosave tick would
        // just be noise there.
        return ok({ nodeId, savedAt: now }, event);
      }

      default:
        return badRequest('Unknown action.', event);
    }
  } catch (err) {
    console.error('admin-nodes.js error:', err);
    throw err; // guard() turns this into a readable JSON 500
  }
}

export const handler = guard(handlerImpl, 'admin-nodes', { expose: true });
