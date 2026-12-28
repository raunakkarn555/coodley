// Coodley — keeps `meta/tree` (the one-read summary the admin Content
// Tree UI loads) in sync with the `nodes` collection, and recomputes
// `ancestors[]` / `fullPath` when a node (and its whole subtree) moves.
import { adminDb } from './firebaseAdmin.js';
import { commitInChunks } from './batch.js';
import { buildFullPath } from './slug.js';

const TREE_SIZE_WARNING_BYTES = 900_000; // ~900KB — see PHASE 3 spec

function toSummary(node) {
  return {
    id: node.id,
    parentId: node.parentId ?? null,
    title: node.title,
    type: node.nodeType,
    status: node.status,
    order: node.order,
  };
}

export async function getTreeDoc() {
  const snap = await adminDb.collection('meta').doc('tree').get();
  if (!snap.exists) return { nodes: [], updatedAt: null, sizeWarning: false };
  return snap.data();
}

/**
 * Merges (upserts by id) the given node summaries into meta/tree.nodes
 * and writes it back in one doc write. Called after any structural
 * change (create/rename/reorder/move/archive/duplicate) — NOT after
 * every small metadata edit (SEO fields etc. don't need to touch the
 * tree at all), which keeps this off the hot path for quota.
 */
export async function upsertTreeNodes(nodesToUpsert) {
  const current = await getTreeDoc();
  const byId = new Map(current.nodes.map((n) => [n.id, n]));
  nodesToUpsert.forEach((n) => byId.set(n.id, toSummary(n)));
  const nodes = Array.from(byId.values());
  await writeTree(nodes);
  return nodes;
}

export async function removeTreeNodes(idsToRemove) {
  const current = await getTreeDoc();
  const removeSet = new Set(idsToRemove);
  const nodes = current.nodes.filter((n) => !removeSet.has(n.id));
  await writeTree(nodes);
  return nodes;
}

async function writeTree(nodes) {
  const payload = { nodes, updatedAt: new Date().toISOString() };
  const bytes = Buffer.byteLength(JSON.stringify(payload), 'utf8');
  payload.sizeWarning = bytes > TREE_SIZE_WARNING_BYTES;
  if (payload.sizeWarning) {
    // Deliberately not auto-sharding — see PHASE 3 spec ("Size 900KB se
    // upar jaye to warning/sharding"). At this size the content tree
    // itself (hundreds of nodes) needs a human decision about how to
    // shard (meta/tree_1, tree_2, ...) and how the admin UI should page
    // through it, so we surface the warning in the doc + Overview screen
    // instead of guessing at a sharding scheme nobody asked for yet.
    console.warn(`meta/tree is ${bytes} bytes (>${TREE_SIZE_WARNING_BYTES}) — consider sharding.`);
  }
  await adminDb.collection('meta').doc('tree').set(payload);
}

/** All descendants of `nodeId` (any depth), via the `ancestors` array-contains index. */
export async function getDescendants(nodeId) {
  const snap = await adminDb.collection('nodes').where('ancestors', 'array-contains', nodeId).get();
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/**
 * Recomputes ancestors[] + fullPath for `nodeId` and its entire subtree
 * after a move (new parent) or a slug change. Returns the list of
 * {id, fullPath} pairs that changed (the caller uses this to write
 * `redirects` for the OLD paths).
 */
export async function recomputeSubtreePaths(nodeId, { newParentId = undefined } = {}) {
  const nodeRef = adminDb.collection('nodes').doc(nodeId);
  const nodeSnap = await nodeRef.get();
  if (!nodeSnap.exists) throw new Error(`recomputeSubtreePaths: node ${nodeId} not found.`);
  const node = { id: nodeId, ...nodeSnap.data() };

  const parentId = newParentId !== undefined ? newParentId : node.parentId;
  let ancestorChain = []; // array of {id, slug}
  if (parentId) {
    const parentSnap = await adminDb.collection('nodes').doc(parentId).get();
    if (!parentSnap.exists) throw new Error(`recomputeSubtreePaths: parent ${parentId} not found.`);
    const parent = parentSnap.data();
    ancestorChain = [...(parent.ancestors || []).map((id, i) => ({ id, slug: parent.ancestorSlugs?.[i] })), { id: parentId, slug: parent.slug }];
  }

  const ancestorIds = ancestorChain.map((a) => a.id);
  const ancestorSlugs = ancestorChain.map((a) => a.slug);
  const newFullPath = buildFullPath(ancestorSlugs, node.slug);

  const changed = [];
  if (newFullPath !== node.fullPath || parentId !== node.parentId) {
    changed.push({ id: nodeId, oldFullPath: node.fullPath, fullPath: newFullPath });
  }

  const ops = [
    {
      ref: nodeRef,
      data: { parentId: parentId ?? null, ancestors: ancestorIds, ancestorSlugs, fullPath: newFullPath, updatedAt: new Date().toISOString() },
    },
  ];

  // Recurse into descendants, rebuilding their fullPath from the new
  // ancestor chain + their own (unchanged) slug.
  const descendants = await getDescendants(nodeId);
  const byParent = new Map();
  descendants.forEach((d) => {
    if (!byParent.has(d.parentId)) byParent.set(d.parentId, []);
    byParent.get(d.parentId).push(d);
  });

  // `parentAncestorIds` / `parentAncestorSlugs` here already include
  // `parentIdLocal` itself — i.e. they ARE the ancestor chain for
  // parentIdLocal's children.
  function walk(parentIdLocal, parentAncestorIds, parentAncestorSlugs) {
    const children = byParent.get(parentIdLocal) || [];
    children.forEach((child) => {
      const childFullPath = buildFullPath(parentAncestorSlugs, child.slug);
      if (childFullPath !== child.fullPath) {
        changed.push({ id: child.id, oldFullPath: child.fullPath, fullPath: childFullPath });
      }
      ops.push({
        ref: adminDb.collection('nodes').doc(child.id),
        data: {
          ancestors: parentAncestorIds,
          ancestorSlugs: parentAncestorSlugs,
          fullPath: childFullPath,
          updatedAt: new Date().toISOString(),
        },
      });
      walk(child.id, [...parentAncestorIds, child.id], [...parentAncestorSlugs, child.slug]);
    });
  }

  walk(nodeId, [...ancestorIds, nodeId], [...ancestorSlugs, node.slug]);

  await commitInChunks(ops);
  return { changed, updatedCount: ops.length };
}
