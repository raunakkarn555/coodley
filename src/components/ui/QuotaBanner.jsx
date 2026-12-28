import Icon from './Icon';
export default function QuotaBanner({ message }) {
  return (
    <div
      role="status"
      style={{
        background: 'var(--amber-bg)',
        border: '1px solid rgba(244,185,66,0.35)',
        borderRadius: 'var(--radius)',
        padding: '14px 18px',
        fontSize: '.86rem',
        color: 'var(--text2)',
        marginBottom: '20px',
      }}
    >
      <Icon name="alert" size={14} inline /> {message || "Today’s free quota is used up. Please try again later."}
    </div>
  );
}
