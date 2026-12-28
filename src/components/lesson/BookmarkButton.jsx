import { useEffect, useState } from 'react';
import { doc, deleteDoc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';
import { friendlyFirestoreError } from '../../lib/firestoreErrors';
import { useToast } from '../ui/Toast';
import Icon from '../ui/Icon';

export default function BookmarkButton({ nodeId, nodeTitle, nodeFullPath }) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [bookmarked, setBookmarked] = useState(false);
  const [loading, setLoading] = useState(!!user);
  const [saving, setSaving] = useState(false);

  const docId = user ? `${user.uid}_${nodeId}` : null;

  useEffect(() => {
    if (!user || !db) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    getDoc(doc(db, 'bookmarks', docId))
      .then((snap) => !cancelled && setBookmarked(snap.exists()))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [user, docId]);

  if (!user) return null; // bookmarks are a signed-in-only feature (no sensible guest/local equivalent)
  if (loading) return null;

  const toggle = async () => {
    const next = !bookmarked;
    setBookmarked(next);
    setSaving(true);
    try {
      if (next) {
        await setDoc(doc(db, 'bookmarks', docId), { uid: user.uid, nodeId, nodeTitle, nodeFullPath, createdAt: new Date().toISOString() });
      } else {
        await deleteDoc(doc(db, 'bookmarks', docId));
      }
    } catch (err) {
      setBookmarked(!next);
      showToast(friendlyFirestoreError(err), 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={saving}
      className="btn-ghost"
      aria-label={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
      style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
    >
      {bookmarked ? <><Icon name="starFill" size={14} inline /> Bookmarked</> : <><Icon name="star" size={14} inline /> Bookmark</>}
    </button>
  );
}
