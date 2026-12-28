import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../lib/api';
import Skeleton from '../../components/ui/Skeleton';
import EmptyState from '../../components/ui/EmptyState';
import SmartImage from '../../components/content/SmartImage';
import UpgradeNotice from '../../components/ui/UpgradeNotice';
import Icon from '../../components/ui/Icon';

function EbooksPage() {
  const [ebooks, setEbooks] = useState(null);
  const [error, setError] = useState('');
  const [quotaHit, setQuotaHit] = useState(false);
  const [busyId, setBusyId] = useState('');

  useEffect(() => {
    api
      .get('/my-ebooks')
      .then((res) => setEbooks(res.ebooks))
      .catch((err) => {
        setError(err.message || 'Could not load ebooks.');
        setEbooks([]);
      });
  }, []);

  const download = async (id) => {
    setError('');
    setQuotaHit(false);
    setBusyId(id);
    try {
      const res = await api.post('/ebook-download', { ebookId: id });
      window.open(res.url, '_blank', 'noopener,noreferrer');
    } catch (err) {
      setError(err.message || 'Download failed.');
      setQuotaHit(!!err.quotaExceeded);
    } finally {
      setBusyId('');
    }
  };

  return (
    <div>
      <div className="admin-topbar">
        <h1 className="admin-h1">My Ebooks</h1>
        <Link to="/ebooks/" className="btn-ghost">
          <Icon name="shoppingBag" size={14} inline /> Store
        </Link>
      </div>

      <UpgradeNotice message={error} upgrade={quotaHit} />

      {ebooks === null ? (
        <Skeleton height="120px" />
      ) : ebooks.length === 0 ? (
        <EmptyState title="No ebooks yet" body="Get a free or paid ebook from the store; it will always be available here." />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '18px' }}>
          {ebooks.map((b) => (
            <div key={b.id} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              {b.cover && <SmartImage src={b.cover.url} alt={b.cover.alt} width={400} height={240} widths={[300, 500]} />}
              <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                <Link to={`/ebooks/${b.slug}/`} style={{ fontFamily: 'var(--font-head)', color: 'var(--text)', textDecoration: 'none' }}>
                  {b.title}
                </Link>
                <p style={{ fontSize: '.76rem', color: 'var(--text3)', flex: 1 }}>
                  {b.source === 'free' ? 'Free' : `Purchased · ₹${b.amount}`}
                  {b.boughtAt ? ` · ${new Date(b.boughtAt).toLocaleDateString('en-IN')}` : ''}
                </p>
                <button type="button" className="btn-primary" onClick={() => download(b.id)} disabled={busyId === b.id}>
                  <Icon name="download" size={14} inline /> {busyId === b.id ? 'Preparing…' : 'Download PDF'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export const Component = EbooksPage;
export default EbooksPage;
