import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, deleteDoc, doc, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';
import { friendlyFirestoreError } from '../../lib/firestoreErrors';
import { useToast } from '../../components/ui/Toast';
import QuotaBanner from '../../components/ui/QuotaBanner';
import Skeleton from '../../components/ui/Skeleton';
import StudySaved from '../../components/dashboard/StudySaved';
import EmptyState from '../../components/ui/EmptyState';

function ProgressBookmarksPage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    if (!user || !db) return;
    setLoading(true);
    getDocs(query(collection(db, 'bookmarks'), where('uid', '==', user.uid)))
      .then((snap) =>
        setBookmarks(
          snap.docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || ''))),
        ),
      )
      .catch((err) => setError(friendlyFirestoreError(err)))
      .finally(() => setLoading(false));
  };

  useEffect(load, [user]);

  const remove = async (bookmarkId) => {
    try {
      await deleteDoc(doc(db, 'bookmarks', bookmarkId));
      setBookmarks((b) => b.filter((x) => x.id !== bookmarkId));
      showToast('Bookmark removed.');
    } catch (err) {
      showToast(friendlyFirestoreError(err), 'error');
    }
  };

  if (loading) return <Skeleton height="200px" />;
  if (error) return <QuotaBanner message={error} />;

  return (
    <div>
      <div className="admin-topbar">
        <h1 className="admin-h1">Bookmarks</h1>
      </div>

      <StudySaved kind="bookmarks" />

      {bookmarks.length === 0 ? (
        <EmptyState title="No bookmarks yet" body="Press the bookmark icon on any lesson page and it will show up here." />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {bookmarks.map((b) => (
            <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}>
              <Link to={`/learn/${b.nodeFullPath || b.nodeId}`} style={{ color: 'var(--text)', fontSize: '.88rem' }}>
                {b.nodeTitle || b.nodeId}
              </Link>
              <button type="button" onClick={() => remove(b.id)} style={{ background: 'none', border: 'none', color: '#f56565', cursor: 'pointer', fontSize: '.78rem' }}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export const Component = ProgressBookmarksPage;
export default ProgressBookmarksPage;
