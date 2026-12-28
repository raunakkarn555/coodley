// Coodley — build-time (SSR-only) content data layer.
//
// Every route `loader`/`getStaticPaths` function imports from here, NEVER
// from firebase-admin or `node:fs` directly. This file guards every real
// body behind `import.meta.env.SSR`, which Vite statically replaces with
// `false` in the CLIENT bundle — the dead `if` branch (including the
// dynamic `import('node:fs')` inside it) gets tree-shaken out entirely,
// so Node builtins and build-only data never leak into browser code.
//
// Data itself comes from .build-cache/published.json, written ONCE per
// build by scripts/fetch-build-data.js — not from a fresh Firestore call
// per page, which is what keeps a build with hundreds of lesson pages to
// a handful of Firestore reads instead of hundreds.

let cachePromise = null;

async function loadCache() {
  if (!import.meta.env.SSR) return { nodes: [], lessonBodies: {}, posts: [], ebooks: [], siteSettings: {}, redirects: [] };
  if (!cachePromise) {
    cachePromise = (async () => {
      const fs = await import('node:fs');
      const path = await import('node:path');
      // NOTE: this module gets bundled into a single file inside
      // vite-react-ssg's temp SSR build dir, so an `import.meta.url`-
      // relative path (e.g. "../../.." from this file's original source
      // location) breaks — the bundled file's location doesn't match the
      // source tree depth. `process.cwd()` is reliable instead: the build
      // is always invoked via `npm run build` from the project root.
      const cacheFile = path.resolve(process.cwd(), '.build-cache', 'published.json');
      if (!fs.existsSync(cacheFile)) {
        throw new Error(
          `content.js: ${cacheFile} not found — did scripts/fetch-build-data.js run before the SSG build? (see package.json "build" script order)`,
        );
      }
      return JSON.parse(fs.readFileSync(cacheFile, 'utf8'));
    })();
  }
  return cachePromise;
}

function buildTree(nodes) {
  const byId = new Map(nodes.map((n) => [n.id, { ...n, children: [] }]));
  const roots = [];
  byId.forEach((n) => {
    if (n.parentId && byId.has(n.parentId)) byId.get(n.parentId).children.push(n);
    else roots.push(n);
  });
  const sortRec = (list) => {
    list.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    list.forEach((n) => sortRec(n.children));
  };
  sortRec(roots);
  return roots;
}

/** All published nodes as a nested tree (children[]), sorted by `order`. */
export async function getTree() {
  const { nodes } = await loadCache();
  return buildTree(nodes);
}

/** All published nodes, flat. */
export async function getAllNodes() {
  const { nodes } = await loadCache();
  return nodes;
}

/** A single published node by its full path (e.g. "dsa/arrays", no leading/trailing slash). */
export async function getNodeByPath(fullPath) {
  const { nodes } = await loadCache();
  return nodes.find((n) => n.fullPath === fullPath) || null;
}

/** The lesson body (bodyMd, resources[]) for a published lesson node. */
export async function getLessonBody(nodeId) {
  const { lessonBodies } = await loadCache();
  return lessonBodies[nodeId] || null;
}

/** A node's ordered siblings (same parentId), for prev/next navigation. */
export async function getSiblings(node) {
  const { nodes } = await loadCache();
  return nodes.filter((n) => n.parentId === node.parentId).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

/**
 * The FULL nested subtree (children, grandchildren, ...) rooted at
 * `nodeId` — used for the lesson page's tree sidebar, which needs to
 * show the whole track structure, not just one level. `getChildren()`
 * deliberately stays shallow (one level) for the container-page listing;
 * this is the deep version.
 */
export async function getSubtree(nodeId) {
  const { nodes } = await loadCache();
  const root = nodes.find((n) => n.id === nodeId);
  if (!root) return null;
  const descendantIds = new Set(nodes.filter((n) => (n.ancestors || []).includes(nodeId)).map((n) => n.id));
  const relevant = nodes.filter((n) => n.id === nodeId || descendantIds.has(n.id));
  const [tree] = buildTree(relevant);
  return tree || { ...root, children: [] };
}

export async function getChildren(nodeId) {
  const { nodes } = await loadCache();
  return nodes.filter((n) => n.parentId === nodeId).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

/** A node's ancestor chain, root-first, for breadcrumbs + the tree sidebar. */
export async function getAncestors(node) {
  const { nodes } = await loadCache();
  return (node.ancestors || []).map((id) => nodes.find((n) => n.id === id)).filter(Boolean);
}

export async function getAllPosts() {
  const { posts } = await loadCache();
  return posts.sort((a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0));
}

export async function getPostBySlug(slug) {
  const { posts } = await loadCache();
  return posts.find((p) => p.slug === slug) || null;
}

/** Published ebooks, newest first (build-time snapshot — the page also refreshes live from Firestore). */
export async function getAllEbooks() {
  const { ebooks = [] } = await loadCache();
  return [...ebooks].sort((a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0));
}

export async function getEbookBySlug(slug) {
  const { ebooks = [] } = await loadCache();
  return ebooks.find((e) => e.slug === slug) || null;
}

export async function getSiteSettings() {
  const { siteSettings } = await loadCache();
  return siteSettings;
}

export async function getRedirects() {
  const { redirects } = await loadCache();
  return redirects;
}

/**
 * Depth-first-ordered flat list of every LESSON node in the tree (skips
 * container nodes), used for sitewide prev/next lesson navigation — so
 * "next" after the last lesson of a module continues into the next
 * module's first lesson, not just within the immediate siblings.
 */
export async function getLessonSequence() {
  const tree = await getTree();
  const out = [];
  const walk = (nodes) => {
    nodes.forEach((n) => {
      if (n.nodeType === 'lesson') out.push(n);
      if (n.children?.length) walk(n.children);
    });
  };
  walk(tree);
  return out;
}

/** Site-wide counts for the Home page's "real counts" section. */
export async function getCounts() {
  const { nodes, posts } = await loadCache();
  return {
    lessons: nodes.filter((n) => n.nodeType === 'lesson').length,
    tracks: nodes.filter((n) => n.nodeType === 'track').length,
    posts: posts.length,
  };
}
