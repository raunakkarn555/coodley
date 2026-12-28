export default function Card({ children, className = '', style, ...rest }) {
  return (
    <div
      className={`c-card ${className}`.trim()}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: '24px',
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
