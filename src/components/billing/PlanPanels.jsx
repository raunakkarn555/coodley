import { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import Icon from '../ui/Icon';
import { PLAN_FEATURES } from '../../config/plans';
import { REGULAR } from './CloudPrice';

const card = { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '22px' };

function Cell({ value }) {
  if (value === true) return <Icon name="checkCircle" size={17} color="var(--accent)" />;
  if (value === false) return <Icon name="x" size={16} color="var(--text3)" />;
  return <span>{value}</span>;
}

/** Free vs Orbit feature table (rows come from src/config/plans.js — same numbers the server enforces). */
export function PlanCompare({ price }) {
  return (
    <div style={{ ...card, marginBottom: '20px', overflowX: 'auto' }}>
      <p style={{ fontFamily: 'var(--font-head)', marginBottom: '14px' }}>Free vs Orbit: what you get</p>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '.86rem', minWidth: '460px' }}>
        <thead>
          <tr style={{ textAlign: 'left', color: 'var(--text3)' }}>
            <th style={{ padding: '8px 6px', fontWeight: 500 }}>Feature</th>
            <th style={{ padding: '8px 6px', fontWeight: 500 }}>
              <Icon name="save" size={14} inline /> Free · ₹0
            </th>
            <th style={{ padding: '8px 6px', fontWeight: 500, color: 'var(--accent)' }}>
              <Icon name="cloud" size={14} inline /> Orbit · {REGULAR > price && <><s>₹{REGULAR}</s> </>}₹{price}/30 days
            </th>
          </tr>
        </thead>
        <tbody>
          {PLAN_FEATURES.map((row) => (
            <tr key={row.label} style={{ borderTop: '1px solid var(--border)' }}>
              <td style={{ padding: '10px 6px', color: 'var(--text)' }}>
                <Icon name={row.icon} size={14} inline color="var(--text3)" /> {row.label}
              </td>
              <td style={{ padding: '10px 6px', color: 'var(--text2)' }}>
                <Cell value={row.free} />
              </td>
              <td style={{ padding: '10px 6px', color: 'var(--text)' }}>
                <Cell value={row.cloud} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ marginTop: '12px', fontSize: '.78rem', color: 'var(--text3)' }}>Free plan daily limits reset at midnight (IST).</p>
    </div>
  );
}

/** Today's usage for the signed-in user (Free = meters, Cloud = "unlimited"). */
export function UsageMeters() {
  const [usage, setUsage] = useState(null);

  useEffect(() => {
    let cancelled = false;
    api
      .get('/plan-usage')
      .then((u) => !cancelled && setUsage(u))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  if (!usage) return null;
  return (
    <div style={{ ...card, marginBottom: '20px' }}>
      <p style={{ fontFamily: 'var(--font-head)', marginBottom: '14px' }}>Today’s usage</p>
      {usage.cloud ? (
        <p style={{ color: 'var(--text2)', fontSize: '.88rem' }}>
          <Icon name="sparkles" size={14} inline /> Orbit plan — all requests are unlimited.
        </p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '14px' }}>
          {usage.items.map((it) => {
            const pct = Math.min(100, Math.round((it.used / it.limit) * 100));
            const full = it.used >= it.limit;
            return (
              <div key={it.feature}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.8rem', marginBottom: '6px', color: 'var(--text2)' }}>
                  <span>{it.label}</span>
                  <span style={{ color: full ? '#f56565' : 'var(--text)' }}>
                    {it.used}/{it.limit}
                  </span>
                </div>
                <div style={{ height: '6px', borderRadius: '99px', background: 'var(--bg3)', overflow: 'hidden' }}>
                  <div style={{ width: `${pct}%`, height: '100%', background: full ? '#f56565' : 'var(--accent)' }} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
