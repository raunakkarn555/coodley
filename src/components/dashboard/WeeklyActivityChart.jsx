/** `activityDates`: array of 'YYYY-MM-DD' strings (from progressSummary). */
export default function WeeklyActivityChart({ activityDates = [] }) {
  const set = new Set(activityDates);
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = d.toISOString().slice(0, 10);
    return { key, label: d.toLocaleDateString('en-IN', { weekday: 'short' })[0], active: set.has(key) };
  });

  const w = 280;
  const h = 70;
  const barW = 28;
  const gap = (w - barW * 7) / 8;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h} role="img" aria-label="Weekly activity">
      {days.map((d, i) => {
        const x = gap + i * (barW + gap);
        const barH = d.active ? 40 : 10;
        return (
          <g key={d.key}>
            <rect x={x} y={h - 20 - barH} width={barW} height={barH} rx="4" fill={d.active ? 'var(--accent)' : 'var(--border2)'} />
            <text x={x + barW / 2} y={h - 4} textAnchor="middle" fontSize="10" fill="var(--text3)">
              {d.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
