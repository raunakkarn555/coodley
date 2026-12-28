import { useEffect, useState } from 'react';
import { inboxApi } from '../../lib/admin/inboxAnalytics';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/ui/Toast';
import Skeleton from '../../components/ui/Skeleton';
import EmptyState from '../../components/ui/EmptyState';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import Icon from '../../components/ui/Icon';

const linkBtn = { background: 'none', border: 'none', fontSize: '.76rem', cursor: 'pointer', padding: 0 };

function InboxPage() {
  const { role } = useAuth();
  const { showToast } = useToast();
  const [type, setType] = useState('all');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toDelete, setToDelete] = useState(null);
  const canDelete = ['admin', 'owner'].includes(role);

  const load = () => {
    setLoading(true);
    inboxApi
      .list(type)
      .then((data) => setItems(data.items || []))
      .catch((err) => showToast(err?.message || 'Load nahi ho paaya.', 'error'))
      .finally(() => setLoading(false));
  };

  useEffect(load, [type]); // eslint-disable-line react-hooks/exhaustive-deps

  const markRead = async (id) => {
    await inboxApi.markRead(id);
    setItems((i) => i.map((x) => (x.id === id ? { ...x, read: true } : x)));
  };

  const remove = async () => {
    await inboxApi.delete(toDelete.id);
    setItems((i) => i.filter((x) => x.id !== toDelete.id));
    showToast('Message delete ho gaya.');
  };

  const unread = items.filter((x) => !x.read).length;

  return (
    <div>
      <div className="admin-topbar">
        <h1 className="admin-h1">
          Inbox {unread > 0 && <span className="admin-sidebar-badge">{unread} new</span>}
        </h1>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        {['all', 'contact', 'report', 'spam'].map((t) => (
          <button key={t} type="button" className="topic-pill" style={t === type ? { background: 'var(--accent-dim)', color: 'var(--accent)', borderColor: 'transparent' } : undefined} onClick={() => setType(t)}>
            {t}
          </button>
        ))}
      </div>

      {loading ? (
        <Skeleton height="200px" />
      ) : items.length === 0 ? (
        <EmptyState title="Inbox khaali hai" body="Contact form se aaye messages yahan dikhenge." />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {items.map((entry) => (
            <div key={entry.id} style={{ padding: '14px 16px', background: entry.read ? 'var(--surface)' : 'var(--accent-dim)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
                <span style={{ display: 'inline-flex', gap: '6px', alignItems: 'center' }}>
                  <span className="admin-badge" style={{ background: 'var(--bg3)', color: 'var(--text2)' }}>
                    {entry.type}
                  </span>
                  {entry.topic && (
                    <span className="admin-badge" style={{ background: 'var(--bg3)', color: 'var(--text2)' }}>
                      {entry.topic}
                    </span>
                  )}
                </span>
                <span style={{ display: 'inline-flex', gap: '14px', alignItems: 'center' }}>
                  {entry.type === 'contact' && entry.email && (
                    <a href={`mailto:${entry.email}?subject=${encodeURIComponent('Re: Coodley contact')}`} style={{ ...linkBtn, color: 'var(--accent)', textDecoration: 'none' }}>
                      <Icon name="mail" size={13} inline /> Reply
                    </a>
                  )}
                  {!entry.read && (
                    <button type="button" onClick={() => markRead(entry.id)} style={{ ...linkBtn, color: 'var(--text3)' }}>
                      <Icon name="check" size={13} inline /> Mark read
                    </button>
                  )}
                  {canDelete && (
                    <button type="button" onClick={() => setToDelete(entry)} style={{ ...linkBtn, color: '#f56565' }} aria-label="Delete message">
                      <Icon name="x" size={13} inline /> Delete
                    </button>
                  )}
                </span>
              </div>
              {entry.type === 'contact' && (
                <p style={{ fontSize: '.78rem', color: 'var(--text3)', marginBottom: '4px' }}>
                  {entry.name} · {entry.email}
                </p>
              )}
              {entry.type === 'report' && entry.nodeId && <p style={{ fontSize: '.78rem', color: 'var(--text3)', marginBottom: '4px' }}>Lesson: {entry.nodeId}</p>}
              <p style={{ fontSize: '.86rem', color: 'var(--text)', whiteSpace: 'pre-wrap' }}>{entry.message}</p>
              <p style={{ fontSize: '.72rem', color: 'var(--text3)', marginTop: '6px' }}>{entry.createdAt ? new Date(entry.createdAt).toLocaleString('en-IN') : ''}</p>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={!!toDelete}
        title="Ye message delete karein?"
        body={toDelete ? `${toDelete.name || 'Report'}${toDelete.email ? ` (${toDelete.email})` : ''} ka message hamesha ke liye hat jaayega.` : ''}
        confirmLabel="Delete"
        danger
        onConfirm={remove}
        onClose={() => setToDelete(null)}
      />
    </div>
  );
}

export const Component = InboxPage;
export default InboxPage;
