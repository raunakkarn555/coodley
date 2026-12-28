import { collection, endAt, getDocs, limit, orderBy, query, startAt } from 'firebase/firestore';
import { db } from '../firebase';
import { api } from '../api';

const call = (payload) => api.post('/admin-image-links', payload);

export const imageLinksApi = {
  // Writes + server-side validation go through the Function.
  save: (fields) => call({ action: 'save', ...fields }),
  delete: (id) => call({ action: 'delete', id }),
  check: (cursor) => call({ action: 'check', cursor }),

  // Reads go straight to Firestore — firestore.rules already allows
  // staff (editor/admin/owner) to read imageLinks, so there's no need to
  // round-trip through a Function (and it's one less write to the
  // rateLimits collection per keystroke in the picker's search box).
  async list(max = 30) {
    if (!db) return [];
    const snap = await getDocs(query(collection(db, 'imageLinks'), orderBy('createdAt', 'desc'), limit(max)));
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  },

  async search(q, max = 20) {
    if (!db || !q) return [];
    const snap = await getDocs(
      query(collection(db, 'imageLinks'), orderBy('alt'), startAt(q), endAt(`${q}\uf8ff`), limit(max)),
    );
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  },
};
