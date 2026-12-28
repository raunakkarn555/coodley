import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';

/** One Firestore read: the whole Content Tree summary. */
export async function fetchTree() {
  if (!db) return { nodes: [], updatedAt: null, sizeWarning: false };
  const snap = await getDoc(doc(db, 'meta', 'tree'));
  if (!snap.exists()) return { nodes: [], updatedAt: null, sizeWarning: false };
  return snap.data();
}

/** Builds a nested tree (children[]) from the flat meta/tree.nodes array. */
export function buildTreeStructure(flatNodes) {
  const byId = new Map(flatNodes.map((n) => [n.id, { ...n, children: [] }]));
  const roots = [];
  byId.forEach((node) => {
    if (node.parentId && byId.has(node.parentId)) {
      byId.get(node.parentId).children.push(node);
    } else {
      roots.push(node);
    }
  });
  const sortByOrder = (a, b) => (a.order ?? 0) - (b.order ?? 0);
  const sortRec = (list) => {
    list.sort(sortByOrder);
    list.forEach((n) => sortRec(n.children));
  };
  sortRec(roots);
  return roots;
}
