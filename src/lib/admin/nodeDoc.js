import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';

export async function fetchNode(nodeId) {
  if (!db || !nodeId) return null;
  const snap = await getDoc(doc(db, 'nodes', nodeId));
  return snap.exists() ? { id: nodeId, ...snap.data() } : null;
}

export async function fetchLessonBody(nodeId) {
  if (!db || !nodeId) return null;
  const snap = await getDoc(doc(db, 'lessonBodies', nodeId));
  return snap.exists() ? snap.data() : null;
}
