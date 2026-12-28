import { useEffect, useState } from 'react';
import { analyticsApi } from '../../lib/admin/inboxAnalytics';
import { useToast } from '../../components/ui/Toast';
import Skeleton from '../../components/ui/Skeleton';

function SeriesChart({ series, field, label, color }) {
  const max = Math.max(1, ...series.map((s) => s[field]));
  const w = 700;
  const h = 160;
  const barW = w / series.length - 6;

  return (
    <div>
      <p style={{ fontSize: '.78rem', color: 'var(--text3)', marginBottom: '8px' }}>{label}</p>
      <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h}>
        {series.map((s, i) => {
          const barH = (s[field] / max) * (h - 24);
          const x = i * (barW + 6);
          return (
            <g key={s.date}>
              <rect x={x} y={h - 20 - barH} width={barW} height={barH} rx="3" fill={color} />
              <title>{`${s.date}: ${s[field]}`}</title>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function AnalyticsPage() {
  const { showToast } = useToast();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analyticsApi
      .get(14)
      .then(setData)
      .catch((err) => showToast(err?.message || 'Analytics load nahi ho paayi.', 'error'))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) return <Skeleton height="300px" />;
  if (!data) return null;

  const totalSignups = data.series.reduce((a, s) => a + s.signups, 0);
  const totalCompletions = data.series.reduce((a, s) => a + s.completions, 0);

  return (
    <div>
      <div className="admin-topbar">
        <h1 className="admin-h1">Analytics</h1>
      </div>
      <p style={{ fontSize: '.82rem', color: 'var(--text2)', marginBottom: '24px' }}>
        Last 14 days — from daily rollup counters (<code>stats/{'{date}'}</code>), not raw per-visitor event logs.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,160px),1fr))', gap: '14px', marginBottom: '28px' }}>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '18px' }}>
          <p style={{ fontSize: '.76rem', color: 'var(--text3)' }}>New signups</p>
          <p style={{ fontFamily: 'var(--font-head)', fontSize: '1.4rem' }}>{totalSignups}</p>
        </div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '18px' }}>
          <p style={{ fontSize: '.76rem', color: 'var(--text3)' }}>Lesson completions</p>
          <p style={{ fontFamily: 'var(--font-head)', fontSize: '1.4rem' }}>{totalCompletions}</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '32px' }}>
        <SeriesChart series={data.series} field="signups" label="Signups / day" color="var(--accent)" />
        <SeriesChart series={data.series} field="completions" label="Lesson completions / day" color="#5ba4f5" />
      </div>

      <div>
        <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', marginBottom: '12px' }}>Top lessons (by completions)</h3>
        {data.topLessons.length === 0 ? (
          <p style={{ color: 'var(--text3)', fontSize: '.86rem' }}>Abhi tak koi completion data nahi hai.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Node ID</th>
                <th>Completions</th>
              </tr>
            </thead>
            <tbody>
              {data.topLessons.map((l) => (
                <tr key={l.nodeId}>
                  <td style={{ color: 'var(--text)' }}>{l.nodeId}</td>
                  <td>{l.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export const Component = AnalyticsPage;
export default AnalyticsPage;
