import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '../../../lib/firebase';
import { postsApi } from '../../../lib/admin/posts';
import { useToast } from '../../../components/ui/Toast';
import Skeleton from '../../../components/ui/Skeleton';
import EmptyState from '../../../components/ui/EmptyState';
import Modal from '../../../components/ui/Modal';

export default function BlogList() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [addOpen, setAddOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      if (db) {
        const snap = await getDocs(query(collection(db, 'posts'), orderBy('updatedAt', 'desc')));
        setPosts(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      }
    } catch {
      showToast('Posts load nahi ho paaye.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = posts.filter((p) => {
    if (statusFilter !== 'all' && p.status !== statusFilter) return false;
    if (search && !p.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const createPost = async () => {
    if (!newTitle.trim()) return;
    try {
      const created = await postsApi.create({ title: newTitle.trim() });
      setAddOpen(false);
      setNewTitle('');
      navigate(`/admin/blog/${created.id}`);
    } catch (err) {
      showToast(err.message || 'Post create nahi ho paaya.', 'error');
    }
  };

  return (
    <div>
      <div className="admin-topbar">
        <h1 className="admin-h1">Blog</h1>
        <button type="button" className="btn-primary" onClick={() => setAddOpen(true)}>
          + New post
        </button>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '18px', flexWrap: 'wrap' }}>
        <input className="admin-input" style={{ maxWidth: '260px' }} placeholder="Search title…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="admin-select" style={{ maxWidth: '160px' }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">All status</option>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
      </div>

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} height="40px" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState title="Koi post nahi mila" body="Naya post banao ya filter clear karo." />
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Status</th>
              <th>Category</th>
              <th>Updated</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} style={{ cursor: 'pointer' }} onClick={() => navigate(`/admin/blog/${p.id}`)}>
                <td style={{ color: 'var(--text)' }}>{p.title}</td>
                <td>
                  <span className={`admin-badge ${p.status}`}>{p.status}</span>
                </td>
                <td>{p.category || '—'}</td>
                <td>{p.updatedAt ? new Date(p.updatedAt).toLocaleDateString('en-IN') : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="New blog post">
        <label className="admin-field-label" htmlFor="new-post-title">
          Title
        </label>
        <input id="new-post-title" className="admin-input" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} style={{ marginBottom: '14px' }} autoFocus />
        <button type="button" className="btn-primary auth-submit" onClick={createPost}>
          Create
        </button>
      </Modal>
    </div>
  );
}
export const Component = BlogList;
