import { useEffect, useState } from 'react';
import { projectsApi } from '../../lib/admin/community';
import { useToast } from '../../components/ui/Toast';
import Skeleton from '../../components/ui/Skeleton';
import EmptyState from '../../components/ui/EmptyState';

function CommunityAdmin() {
  const { showToast } = useToast();
  const [status, setStatus] = useState('pending');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    projectsApi
      .list(status)
      .then((data) => setItems(data.items || []))
      .catch((err) => showToast(err?.message || 'Load nahi ho paaya.', 'error'))
      .finally(() => setLoading(false));
  };

  useEffect(load, [status]); // eslint-disable-line react-hooks/exhaustive-deps

  const act = async (id, action) => {
    try {
      if (action === 'approve') await projectsApi.approve(id);
      else await projectsApi.reject(id);
      showToast(action === 'approve' ? 'Approved.' : 'Rejected.');
      setItems((i) => i.filter((x) => x.id !== id));
    } catch (err) {
      showToast(err.message || 'Action fail ho gayi.', 'error');
    }
  };

  return (
    <div>
      <div className="admin-topbar">
        <h1 className="admin-h1">Community — Project Submissions</h1>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        {['pending', 'approved', 'rejected'].map((s) => (
          <button key={s} type="button" className="topic-pill" style={s === status ? { background: 'var(--accent-dim)', color: 'var(--accent)', borderColor: 'transparent' } : undefined} onClick={() => setStatus(s)}>
            {s}
          </button>
        ))}
      </div>

      {loading ? (
        <Skeleton height="200px" />
      ) : items.length === 0 ? (
        <EmptyState title={`Koi ${status} submission nahi hai`} />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {items.map((p) => (
            <div key={p.id} style={{ display: 'flex', gap: '16px', padding: '16px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
              {p.imageUrl && <img src={p.imageUrl} alt={p.title} style={{ width: '100px', height: '70px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', flexShrink: 0 }} />}
              <div style={{ flex: 1 }}>
                <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '.92rem', marginBottom: '4px' }}>{p.title}</h3>
                <p style={{ fontSize: '.82rem', color: 'var(--text2)', marginBottom: '6px' }}>{p.description}</p>
                <p style={{ fontSize: '.76rem', color: 'var(--text3)' }}>
                  <a href={p.projectUrl} target="_blank" rel="noopener noreferrer">
                    {p.projectUrl}
                  </a>{' '}
                  · {p.byEmail}
                </p>
              </div>
              {status === 'pending' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flexShrink: 0 }}>
                  <button type="button" className="btn-primary" style={{ padding: '6px 14px', fontSize: '.78rem' }} onClick={() => act(p.id, 'approve')}>
                    Approve
                  </button>
                  <button type="button" className="btn-ghost" style={{ padding: '6px 14px', fontSize: '.78rem', color: '#f56565' }} onClick={() => act(p.id, 'reject')}>
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export const Component = CommunityAdmin;
export default CommunityAdmin;
