import { useEffect, useState } from 'react';
import { imageLinksApi } from '../../lib/admin/imageLinks';
import { useToast } from '../../components/ui/Toast';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import EmptyState from '../../components/ui/EmptyState';
import Skeleton from '../../components/ui/Skeleton';
import Icon from '../../components/ui/Icon';

export default function ImageLinksPage() {
  const { showToast } = useToast();
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [checking, setChecking] = useState(false);
  const [checkProgress, setCheckProgress] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      setLinks(await imageLinksApi.list(100));
    } catch (err) {
      showToast(err?.message || 'Image links load nahi ho paaye.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSearch = async (q) => {
    setSearch(q);
    if (!q) return load();
    setLoading(true);
    try {
      setLinks(await imageLinksApi.search(q));
    } finally {
      setLoading(false);
    }
  };

  const doDelete = async () => {
    await imageLinksApi.delete(deleteTarget.id);
    showToast('Deleted.');
    load();
  };

  const runCheck = async () => {
    setChecking(true);
    let cursor;
    let totalChecked = 0;
    let totalBroken = 0;
    try {
      do {
        const res = await imageLinksApi.check(cursor);
        totalChecked += res.results.length;
        totalBroken += res.results.filter((r) => !r.ok).length;
        setCheckProgress({ checked: totalChecked, broken: totalBroken });
        cursor = res.nextCursor;
      } while (cursor);
      showToast(`Check complete: ${totalChecked} checked, ${totalBroken} broken.`, totalBroken ? 'error' : 'default');
      load();
    } catch (err) {
      showToast(err.message || 'Check fail ho gaya.', 'error');
    } finally {
      setChecking(false);
    }
  };

  return (
    <div>
      <div className="admin-topbar">
        <h1 className="admin-h1">Image Links</h1>
        <button type="button" className="btn-primary" onClick={runCheck} disabled={checking}>
          {checking ? `Checking… (${checkProgress?.checked || 0} done)` : 'Check image links'}
        </button>
      </div>

      <input
        className="admin-input"
        style={{ maxWidth: '320px', marginBottom: '18px' }}
        placeholder="Search by alt text…"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px,1fr))', gap: '12px' }}>
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} height="120px" />
          ))}
        </div>
      ) : links.length === 0 ? (
        <EmptyState title="Koi saved image link nahi hai" body="Node Editor ya Blog editor se image add karo, wo yahan library me save ho jaayegi." />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px,1fr))', gap: '14px' }}>
          {links.map((link) => (
            <div key={link.id} style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', overflow: 'hidden', background: 'var(--bg2)' }}>
              <img src={link.url} alt={link.alt} style={{ width: '100%', height: '100px', objectFit: 'cover' }} />
              <div style={{ padding: '10px' }}>
                <p style={{ fontSize: '.78rem', color: 'var(--text2)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={link.alt}>
                  {link.alt}
                </p>
                <p style={{ fontSize: '.7rem', color: 'var(--text3)', marginTop: '2px' }}>{link.source}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                  <span style={{ fontSize: '.68rem', color: link.ok === false ? '#f56565' : 'var(--accent)' }}>
                    {link.ok === false ? <><Icon name="x" size={12} inline /> Broken</> : <><Icon name="check" size={12} inline /> OK</>}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(link)}
                    style={{ background: 'none', border: 'none', color: '#f56565', cursor: 'pointer', fontSize: '.72rem' }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete this image link?"
        body="Ye sirf library se link remove karega — jo nodes/posts pehle se ye image use kar rahe hain unme koi effect nahi padega."
        confirmLabel="Delete"
        danger
        onConfirm={doDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}
export const Component = ImageLinksPage;
