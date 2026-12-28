import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore';
import { db } from '../firebase';
import { api } from '../api';

export async function listUsers(max = 200) {
  // Preferred: server-side list straight from Firebase Auth (shows EVERY
  // account, even ones without a Firestore profile doc yet).
  try {
    const data = await api.post('/admin-users', { action: 'list' });
    if (Array.isArray(data?.users)) return data.users.slice(0, Math.max(max, 1000));
  } catch (err) {
    if (import.meta.env.DEV) console.warn('admin-users list failed, falling back to Firestore:', err);
  }
  if (!db) return [];
  const snap = await getDocs(query(collection(db, 'users'), orderBy('createdAt', 'desc'), limit(max)));
  return snap.docs.map((d) => ({ uid: d.id, ...d.data() }));
}

// Writes (role changes, disable/enable) are owner-only and go through
// the Function — see netlify/functions/admin-users.js (Phase 2).
export const usersApi = {
  setRole: (uid, role) => api.post('/admin-users', { action: 'setRole', uid, role }),
  disable: (uid) => api.post('/admin-users', { action: 'disable', uid }),
  enable: (uid) => api.post('/admin-users', { action: 'enable', uid }),
};
