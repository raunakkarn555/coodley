export default function Skeleton({ width = '100%', height = '16px', radius, className = '', style }) {
  return (
    <span
      className={`c-skeleton ${className}`.trim()}
      style={{
        display: 'block',
        width,
        height,
        borderRadius: radius || 'var(--radius-sm)',
        background:
          'linear-gradient(90deg, var(--bg3) 25%, var(--bg4) 37%, var(--bg3) 63%)',
        backgroundSize: '400% 100%',
        animation: 'coodley-skeleton 1.4s ease infinite',
        ...style,
      }}
    />
  );
}
