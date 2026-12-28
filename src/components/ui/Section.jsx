export default function Section({
  eyebrow,
  eyebrowTone,
  title,
  subtitle,
  children,
  className = '',
  style,
  ...rest
}) {
  return (
    <section className={className} style={style} {...rest}>
      {(eyebrow || title || subtitle) && (
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '40px' }}>
          {eyebrow && (
            <div className={`section-eyebrow ${eyebrowTone ? 'amber' : ''}`.trim()}>{eyebrow}</div>
          )}
          {title && <h2 className="section-title">{title}</h2>}
          {subtitle && <p className="section-sub" style={{ margin: '0 auto' }}>{subtitle}</p>}
        </div>
      )}
      {children}
    </section>
  );
}
