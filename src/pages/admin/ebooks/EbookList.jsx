import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '../../../lib/firebase';
import { ebooksApi } from '../../../lib/admin/ebooks';
import { useToast } from '../../../components/ui/Toast';
import Skeleton from '../../../components/ui/Skeleton';
import EmptyState from '../../../components/ui/EmptyState';
import Modal from '../../../components/ui/Modal';
import Icon from '../../../components/ui/Icon';

export default function EbookList() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [ebooks, setEbooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [addOpen, setAddOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  useEffect(() => {
    (async () => {
      try {
        if (db) {
          const snap = await getDocs(query(collection(db, 'ebooks'), orderBy('updatedAt', 'desc')));
          setEbooks(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        }
      } catch {
        showToast('Ebooks load nahi ho paaye.', 'error');
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = ebooks.filter((e) => (statusFilter === 'all' || e.status === statusFilter) && (!search || e.title.toLowerCase().includes(search.toLowerCase())));

  const create = async () => {
    if (!newTitle.trim()) return;
    try {
      const created = await ebooksApi.create(newTitle.trim());
      navigate(`/admin/ebooks/${created.id}`);
    } catch (err) {
      showToast(err.message || 'Ebook create nahi ho paaya.', 'error');
    }
  };

  return (
    <div>
      <div className="admin-topbar">
        <h1 className="admin-h1">Ebooks</h1>
        <button type="button" className="btn-primary" onClick={() => setAddOpen(true)}>
          <Icon name="plus" size={14} inline /> New ebook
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
        <EmptyState title="Koi ebook nahi mila" body="Naya ebook banao — price set karo (ya free rakho) aur publish karo." />
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Status</th>
              <th>Price</th>
              <th>Updated</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((e) => (
              <tr key={e.id} style={{ cursor: 'pointer' }} onClick={() => navigate(`/admin/ebooks/${e.id}`)}>
                <td style={{ color: 'var(--text)' }}>{e.title}</td>
                <td>
                  <span className={`admin-badge ${e.status}`}>{e.status}</span>
                </td>
                <td>{e.price > 0 ? `₹${e.price}` : 'Free'}</td>
                <td>{e.updatedAt ? new Date(e.updatedAt).toLocaleDateString('en-IN') : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="New ebook">
        <label className="admin-field-label" htmlFor="new-ebook-title">
          Title
        </label>
        <input id="new-ebook-title" className="admin-input" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} style={{ marginBottom: '14px' }} autoFocus />
        <button type="button" className="btn-primary auth-submit" onClick={create}>
          Create
        </button>
      </Modal>
    </div>
  );
}
export const Component = EbookList;
