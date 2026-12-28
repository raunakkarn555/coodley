import { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { useToast } from '../../components/ui/Toast';
import Skeleton from '../../components/ui/Skeleton';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import EmptyState from '../../components/ui/EmptyState';

const fmt = (iso) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const unwrap = (res) => res?.data || res;

function statusOf(u) {
  if (u.staff) return 'Lifetime (admin account)';
  if (u.grant) return u.grant.permanent ? 'Free, permanent' : `Free till ${fmt(u.grant.expiresAt)}`;
  if (u.paidUntil) return `Paid till ${fmt(u.paidUntil)}`;
  return 'Free plan';
}

function CloudAccessPage() {
  const { showToast } = useToast();
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState('');
  const [users, setUsers] = useState(null);
  const [length, setLength] = useState({});
  const [confirm, setConfirm] = useState(null);

  const search = async (q) => {
    setUsers(null);
    try {
      setUsers(unwrap(await api.post('/admin-cloud', { action: 'search', query: q })).users);
      setSearched(q);
    } catch (err) {
      setUsers([]);
      showToast(err.message || 'Search failed.', 'error');
    }
  };

  useEffect(() => { search(''); // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const apply = async () => {
    const { user, body } = confirm;
    try {
      const next = unwrap(await api.post('/admin-cloud', { uid: user.uid, ...body })).user;
      setUsers((list) => list.map((u) => (u.uid === next.uid ? next : u)));
      showToast(body.action === 'grant' ? 'Orbit access given.' : 'Free access removed.');
    } catch (err) {
      showToast(err.message || 'Could not update access.', 'error');
    }
  };

  const ask = (user, body, title) => setConfirm({ user, body, title: `${title} ${user.email || user.uid}?` });
  const set = (uid, patch) => setLength((l) => ({ ...l, [uid]: { amount: 30, unit: 'days', ...l[uid], ...patch } }));

  return (
    <div>
      <div className="admin-topbar"><h1 className="admin-h1">Orbit access</h1></div>
      <p style={{ color: 'var(--text2)', fontSize: '.86rem', marginBottom: 14 }}>
        Give any user the Orbit plan for free, permanently or for a set time. A new grant replaces the previous one. Paid plans are never changed.
      </p>
      <form onSubmit={(e) => { e.preventDefault(); search(query); }} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
        <input className="admin-input" style={{ flex: '1 1 220px' }} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by email or name" aria-label="Search users" />
        <button type="submit" className="btn-primary">Search</button>
      </form>
      {users === null ? <Skeleton height="160px" /> : !users.length ? (
        <EmptyState title={searched ? 'No user found' : 'No free grants yet'} body="Search for a user by email or name to give access." />
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table className="admin-table">
            <thead><tr><th>User</th><th>Current access</th><th>Give free access</th><th /></tr></thead>
            <tbody>
              {users.map((u) => {
                const d = { amount: 30, unit: 'days', ...length[u.uid] };
                const who = u.email || u.uid;
                return (
                  <tr key={u.uid}>
                    <td style={{ color: 'var(--text)' }}>{u.email}{u.displayName ? <><br /><small>{u.displayName}</small></> : null}</td>
                    <td>{statusOf(u)}</td>
                    <td>
                      {u.staff ? <span style={{ color: 'var(--text3)' }}>Not needed</span> : (
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                          <button type="button" className="btn-ghost" onClick={() => ask(u, { action: 'grant', permanent: true }, 'Give permanent Orbit access to')}>Permanent</button>
                          <input type="number" min="1" max="3650" className="admin-input" style={{ width: 80 }} value={d.amount} onChange={(e) => set(u.uid, { amount: e.target.value })} aria-label={`Duration for ${who}`} />
                          <select className="admin-select" style={{ width: 'auto' }} value={d.unit} onChange={(e) => set(u.uid, { unit: e.target.value })} aria-label={`Duration unit for ${who}`}>
                            <option value="days">days</option><option value="months">months</option><option value="years">years</option>
                          </select>
                          <button type="button" className="btn-ghost" disabled={!(Number.isInteger(Number(d.amount)) && d.amount >= 1 && d.amount <= 3650)} onClick={() => ask(u, { action: 'grant', amount: Number(d.amount), unit: d.unit }, `Give ${d.amount} ${d.unit} of Orbit access to`)}>Give for this time</button>
                        </div>
                      )}
                    </td>
                    <td>{u.grant && <button type="button" className="btn-ghost" onClick={() => ask(u, { action: 'revoke' }, 'Remove free Orbit access from')}>Remove</button>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <ConfirmDialog open={!!confirm} title={confirm?.title || ''} body="The change takes effect immediately." confirmLabel="Confirm" onConfirm={apply} onClose={() => setConfirm(null)} />
    </div>
  );
}
export const Component = CloudAccessPage;
