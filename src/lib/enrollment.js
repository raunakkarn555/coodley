import { useCallback, useEffect, useState } from 'react';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { db } from './firebase';

// Enrollment is free and always saved in this browser.
// Only active Orbit plan members also save it to Firestore (enforced by firestore.rules).
const KEY = 'coodley-enrolled';
const DIRTY = 'coodley-enrolled-dirty:';
const SYNCED = 'coodley-enrolled-synced:';
const get = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const set = (k, v) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* storage blocked */ } };
const read = () => {
  try { const v = JSON.parse(get(KEY) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
};
const push = async (uid, courses) => {
  await setDoc(doc(db, 'enrollments', uid), { courses, updatedAt: serverTimestamp() });
  set(DIRTY + uid, null);
  set(SYNCED + uid, '1');
};

export function useEnrollment() {
  const { user, isCloud } = useAuth();
  const uid = user?.uid;
  const cloud = !!(uid && isCloud && db);
  const [enrolled, setEnrolled] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => { setEnrolled(read()); }, []);

  useEffect(() => {
    if (!cloud) return undefined;
    let off = false;
    (async () => {
      try {
        const snap = await getDoc(doc(db, 'enrollments', uid));
        if (off) return;
        const remote = snap.exists() ? snap.data().courses || [] : [];
        let next = remote;
        // A change that has not reached the cloud wins; the first sync merges both copies.
        if (get(DIRTY + uid)) next = read();
        else if (!get(SYNCED + uid)) next = [...new Set([...remote, ...read()])];
        set(KEY, JSON.stringify(next));
        setEnrolled(next);
        await push(uid, next);
        setError(false);
      } catch {
        if (!off) setError(true);
      }
    })();
    return () => { off = true; };
  }, [cloud, uid]);

  const toggle = useCallback((slug) => {
    const now = read();
    const next = now.includes(slug) ? now.filter((x) => x !== slug) : [...now, slug];
    set(KEY, JSON.stringify(next));
    setEnrolled(next);
    if (uid) set(DIRTY + uid, '1');
    if (cloud) push(uid, next).then(() => setError(false)).catch(() => setError(true));
  }, [cloud, uid]);

  // Signed-out visitors are not enrolled in anything.
  return { enrolled: user ? enrolled : [], toggle, cloud, error };
}
