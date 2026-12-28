import { useCallback, useEffect, useState } from 'react';
import { api } from '../../lib/api';
import Skeleton from '../../components/ui/Skeleton';

// Spark free-plan limits, checked on firebase.google.com in December 2026.
const LIMITS = { reads: 50000, writes: 20000, deletes: 20000, storageBytes: 1024 ** 3 };
const card = { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 18 };
const h2 = { fontFamily: 'var(--font-head)', fontSize: '1rem', margin: '24px 0 10px' };
const fine = { fontSize: '.8rem', color: 'var(--text3)' };
const num = (n) => Number(n).toLocaleString('en-IN');
const mib = (b) => `${(b / 1024 ** 2).toFixed(1)} MB`;

function Meter({ label, used, limit, format = num, note }) {
  const known = used !== null && used !== undefined;
  const pct = known ? (used / limit) * 100 : 0;
  const color = pct >= 90 ? '#ef4444' : pct >= 70 ? '#f59e0b' : 'var(--accent)';
  return (
    <div style={card}>
      <p style={fine}>{label}</p>
      <p style={{ fontFamily: 'var(--font-head)', fontSize: '1.4rem' }}>{known ? format(used) : '—'} <span style={fine}>/ {format(limit)}</span></p>
      <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.min(100, Math.round(pct))} style={{ height: 8, borderRadius: 8, background: 'var(--border)', overflow: 'hidden', margin: '8px 0' }}>
        <div style={{ width: `${Math.min(100, pct)}%`, height: '100%', background: color }} />
      </div>
      <p style={fine}>{known ? `${format(Math.max(0, limit - used))} left · ${pct.toFixed(1)}% used` : 'Not available yet'}{note ? ` · ${note}` : ''}</p>
    </div>
  );
}

function Problem({ problem, projectId, serviceAccount }) {
  return (
    <div style={{ ...card, borderColor: '#f59e0b', marginBottom: 20 }} role="alert">
      <p style={{ fontFamily: 'var(--font-head)', marginBottom: 8 }}>Live usage is not connected yet</p>
      {problem.code === 'error' ? <p style={fine}>{problem.message}</p> : (
        <ol style={{ fontSize: '.84rem', color: 'var(--text2)', paddingLeft: 18, lineHeight: 1.8 }}>
          <li>Open <a href={`https://console.cloud.google.com/iam-admin/iam?project=${projectId}`} target="_blank" rel="noreferrer" style={{ color: 'var(--accent)' }}>Google Cloud → IAM</a> for your Firebase project.</li>
          <li>Edit the service account <code style={{ wordBreak: 'break-all' }}>{serviceAccount}</code> (or use Grant access with this address).</li>
          <li>Add the role <b>Monitoring Viewer</b> and save.</li>
          <li>Check that the <a href={`https://console.cloud.google.com/apis/library/monitoring.googleapis.com?project=${projectId}`} target="_blank" rel="noreferrer" style={{ color: 'var(--accent)' }}>Cloud Monitoring API</a> is enabled.</li>
          <li>Wait a few minutes, then press Refresh.</li>
        </ol>
      )}
    </div>
  );
}

function UsagePage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    setLoading(true); setError('');
    api.post('/admin-usage', {})
      .then((res) => setData(res || null))
      .catch((err) => setError(err.message || 'Could not load usage.'))
      .finally(() => setLoading(false));
  }, []);
  useEffect(load, [load]);

  const f = data?.firestore;
  const today = f?.series[f.series.length - 1];
  const counts = data?.counts;

  return (
    <div>
      <div className="admin-topbar">
        <h1 className="admin-h1">Usage &amp; limits</h1>
        <button type="button" className="btn-ghost" onClick={load} disabled={loading}>{loading ? 'Loading…' : 'Refresh'}</button>
      </div>
      {error && <p role="alert" style={{ color: '#ef4444', marginBottom: 16 }}>{error}</p>}
      {loading && !data && <Skeleton height="240px" />}
      {data?.problem && <Problem problem={data.problem} projectId={data.projectId} serviceAccount={data.serviceAccount} />}

      {data && (
        <>
          <h2 style={{ ...h2, marginTop: 0 }}>Firestore — today (Spark plan)</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: 12 }}>
            <Meter label="Document reads today" used={today?.reads} limit={LIMITS.reads} />
            <Meter label="Document writes today" used={today?.writes} limit={LIMITS.writes} />
            <Meter label="Document deletes today" used={today?.deletes} limit={LIMITS.deletes} />
            <Meter label="Stored data (total)" used={f?.storageBytes} limit={LIMITS.storageBytes} format={mib} />
          </div>
          <p style={{ ...fine, marginTop: 8 }}>Daily limits reset at midnight Pacific time (12:30 or 1:30 pm IST). Numbers can lag a few minutes and may differ slightly from billing. Updated {new Date(data.fetchedAt).toLocaleTimeString('en-IN')}.</p>

          {f && (
            <>
              <h2 style={h2}>Last {f.series.length} days</h2>
              <div style={{ overflowX: 'auto' }}>
                <table className="admin-table">
                  <thead><tr><th>Date (Pacific)</th><th>Reads</th><th>Writes</th><th>Deletes</th></tr></thead>
                  <tbody>
                    {[...f.series].reverse().map((d) => (
                      <tr key={d.date}>
                        <td style={{ color: 'var(--text)' }}>{d.date}</td>
                        <td>{num(d.reads)} ({Math.round((d.reads / LIMITS.reads) * 100)}%)</td>
                        <td>{num(d.writes)} ({Math.round((d.writes / LIMITS.writes) * 100)}%)</td>
                        <td>{num(d.deletes)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          <h2 style={h2}>Your data</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 140px), 1fr))', gap: 12 }}>
            {[['users', 'Users'], ['certificates', 'Certificates'], ['progress', 'Progress records'], ['inbox', 'Inbox entries'], ['projects', 'Projects'], ['orders', 'Payment orders']].map(([key, label]) => (
              <div key={key} style={card}>
                <p style={fine}>{label}</p>
                <p style={{ fontFamily: 'var(--font-head)', fontSize: '1.3rem' }}>{counts?.[key] === null || counts?.[key] === undefined ? '—' : num(counts[key])}</p>
              </div>
            ))}
          </div>
        </>
      )}

      <h2 style={h2}>Other limits (not readable from here)</h2>
      <div style={{ overflowX: 'auto' }}>
        <table className="admin-table">
          <thead><tr><th>Service</th><th>Free limit</th><th>Where to check</th></tr></thead>
          <tbody>
            <tr><td>Firestore data sent out</td><td>10 GiB a month</td><td>Firebase console → Firestore → Usage</td></tr>
            <tr><td>Password reset email links</td><td>1,500 a day</td><td>Firebase console → Authentication</td></tr>
            <tr><td>Email verification links</td><td>10,000 a day</td><td>Firebase console → Authentication</td></tr>
            <tr><td>Netlify hosting (free plan)</td><td>300 credits a month; 1 GB sent = 20 credits, 10,000 requests = 2 credits, 1 live deploy = 15 credits</td><td>Netlify → Usage &amp; billing</td></tr>
          </tbody>
        </table>
      </div>
      <p style={{ ...fine, marginTop: 8 }}>Limits as published in December 2026; providers can change them. If Netlify credits run out, the free plan pauses the site, so watch that page too.</p>
    </div>
  );
}

export const Component = UsagePage;
export default UsagePage;
