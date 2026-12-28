import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { publishQueueApi, deployApi } from '../../lib/admin/misc';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/ui/Toast';
import Skeleton from '../../components/ui/Skeleton';
import EmptyState from '../../components/ui/EmptyState';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import Icon from '../../components/ui/Icon';

export default function PublishQueuePage() {
  const { role } = useAuth();
  const { showToast } = useToast();
  const ctx = useOutletContext();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmDeploy, setConfirmDeploy] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await publishQueueApi.list();
      setItems(data.items || []);
    } catch (err) {
      showToast(err?.message || 'Queue load nahi ho paayi.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const doDeploy = async () => {
    const res = await deployApi.trigger();
    showToast(`Deploy triggered! ${res.queuedCount} changes queued.`);
    load();
    ctx?.refreshPendingCount?.();
  };

  const canDeploy = ['admin', 'owner'].includes(role);

  return (
    <div>
      <div className="admin-topbar">
        <h1 className="admin-h1">Publish Queue</h1>
        {canDeploy && (
          <button type="button" className="btn-primary" onClick={() => setConfirmDeploy(true)} disabled={items.length === 0}>
            <Icon name="rocket" size={14} inline /> Deploy site ({items.length})
          </button>
        )}
      </div>

      <p style={{ fontSize: '.82rem', color: 'var(--text2)', marginBottom: '18px' }}>
        Har deploy Netlify credits kharch karta hai (free tier ~20 build minutes/month). Kai changes jama karke ek
        baar deploy karo, har publish ke baad turant nahi.
      </p>

      {loading ? (
        <Skeleton height="160px" />
      ) : items.length === 0 ? (
        <EmptyState title="Queue khaali hai" body="Koi pending change nahi hai deploy karne ke liye." />
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Reason</th>
              <th>Queued at</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td style={{ color: 'var(--text)' }}>{item.reason}</td>
                <td>{item.createdAt ? new Date(item.createdAt).toLocaleString('en-IN') : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <ConfirmDialog
        open={confirmDeploy}
        title={`Deploy site with ${items.length} pending change(s)?`}
        body="Ye Netlify build hook trigger karega aur ek build minute kharch karega. Rate-limited to once per 2 minutes."
        confirmLabel="Deploy now"
        onConfirm={doDeploy}
        onClose={() => setConfirmDeploy(false)}
      />
    </div>
  );
}
export const Component = PublishQueuePage;
