import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, deleteDoc, doc, getDocs, query, setDoc, where } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';
import { friendlyFirestoreError } from '../../lib/firestoreErrors';
import { useToast } from '../../components/ui/Toast';
import QuotaBanner from '../../components/ui/QuotaBanner';
import Skeleton from '../../components/ui/Skeleton';
import StudySaved from '../../components/dashboard/StudySaved';
import EmptyState from '../../components/ui/EmptyState';
import ConfirmDialog from '../../components/ui/ConfirmDialog';

function NotesPage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = () => {
    if (!user || !db) return;
    setLoading(true);
    getDocs(query(collection(db, 'notes'), where('uid', '==', user.uid)))
      .then((snap) =>
        setNotes(
          snap.docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || ''))),
        ),
      )
      .catch((err) => setError(friendlyFirestoreError(err)))
      .finally(() => setLoading(false));
  };

  useEffect(load, [user]);

  const startEdit = (note) => {
    setEditingId(note.id);
    setDraft(note.body);
  };

  const saveEdit = async () => {
    try {
      await setDoc(doc(db, 'notes', editingId), { body: draft, updatedAt: new Date().toISOString() }, { merge: true });
      setNotes((n) => n.map((x) => (x.id === editingId ? { ...x, body: draft } : x)));
      setEditingId(null);
      showToast('Note saved.');
    } catch (err) {
      showToast(friendlyFirestoreError(err), 'error');
    }
  };

  const doDelete = async () => {
    await deleteDoc(doc(db, 'notes', deleteTarget.id));
    setNotes((n) => n.filter((x) => x.id !== deleteTarget.id));
    showToast('Note deleted.');
  };

  if (loading) return <Skeleton height="200px" />;
  if (error) return <QuotaBanner message={error} />;

  return (
    <div>
      <div className="admin-topbar">
        <h1 className="admin-h1">Notes</h1>
      </div>

      <StudySaved kind="notes" />

      {notes.length === 0 ? (
        <EmptyState title="No notes yet" body="Start writing from the notes panel on any lesson page." />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {notes.map((n) => (
            <div key={n.id} style={{ padding: '16px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <Link to={`/learn/${n.nodeFullPath || n.nodeId}`} style={{ fontSize: '.84rem', color: 'var(--accent)' }}>
                  {n.nodeTitle || n.nodeId}
                </Link>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button type="button" onClick={() => startEdit(n)} style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer', fontSize: '.76rem' }}>
                    Edit
                  </button>
                  <button type="button" onClick={() => setDeleteTarget(n)} style={{ background: 'none', border: 'none', color: '#f56565', cursor: 'pointer', fontSize: '.76rem' }}>
                    Delete
                  </button>
                </div>
              </div>
              {editingId === n.id ? (
                <div>
                  <textarea className="admin-textarea admin-input" rows={4} value={draft} onChange={(e) => setDraft(e.target.value)} style={{ marginBottom: '8px' }} />
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button type="button" className="btn-primary" style={{ padding: '6px 14px', fontSize: '.8rem' }} onClick={saveEdit}>
                      Save
                    </button>
                    <button type="button" className="btn-ghost" style={{ padding: '6px 14px', fontSize: '.8rem' }} onClick={() => setEditingId(null)}>
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <p style={{ fontSize: '.86rem', color: 'var(--text2)', whiteSpace: 'pre-wrap' }}>{n.body}</p>
              )}
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog open={!!deleteTarget} title="Delete this note?" confirmLabel="Delete" danger onConfirm={doDelete} onClose={() => setDeleteTarget(null)} />
    </div>
  );
}

export const Component = NotesPage;
export default NotesPage;
