export default function Badge({ children, tone, className = '', ...rest }) {
  const style = tone
    ? { color: `var(--${tone})`, background: `var(--${tone}-bg)`, borderColor: 'transparent' }
    : undefined;
  return (
    <span className={`topic-pill ${className}`.trim()} style={style} {...rest}>
      {children}
    </span>
  );
}
