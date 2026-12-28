export default function EmptyState({ title, body, action }) {
  return (
    <div
      style={{
        textAlign: 'center',
        padding: '48px 24px',
        border: '1px dashed var(--border2)',
        borderRadius: 'var(--radius-lg)',
        color: 'var(--text2)',
      }}
    >
      <p style={{ fontFamily: 'var(--font-head)', color: 'var(--text)', marginBottom: '6px' }}>{title}</p>
      {body && <p style={{ fontSize: '.86rem', marginBottom: action ? '16px' : 0 }}>{body}</p>}
      {action}
    </div>
  );
}
