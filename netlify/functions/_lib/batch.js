// Coodley — chunked Firestore writes.
//
// A single WriteBatch is capped at 500 operations. Subtree operations
// (archive a module with 80 lessons under it, move a whole track, etc.)
// can exceed that, so this commits in chunks of <=500 sequentially.
import { adminDb } from './firebaseAdmin.js';

const CHUNK_SIZE = 500;

/**
 * @param {Array<{ ref: FirebaseFirestore.DocumentReference, data: object, op?: 'set'|'update' }>} ops
 */
export async function commitInChunks(ops) {
  for (let i = 0; i < ops.length; i += CHUNK_SIZE) {
    const chunk = ops.slice(i, i + CHUNK_SIZE);
    const batch = adminDb.batch();
    chunk.forEach(({ ref, data, op = 'update' }) => {
      if (op === 'set') batch.set(ref, data, { merge: true });
      else if (op === 'delete') batch.delete(ref);
      else batch.update(ref, data);
    });
    await batch.commit();
  }
}
