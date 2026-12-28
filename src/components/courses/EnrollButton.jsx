import { useEffect, useState } from 'react';

const BITS = Array.from({ length: 14 }, (_, i) => i);

/** Enroll button with a short burst animation once enrollment is confirmed (`celebrate`). */
export default function EnrollButton({ celebrate, onClick, children, ...props }) {
  const [burst, setBurst] = useState(false);
  useEffect(() => { if (celebrate) setBurst(true); }, [celebrate]);
  useEffect(() => {
    if (!burst) return undefined;
    const t = setTimeout(() => setBurst(false), 900);
    return () => clearTimeout(t);
  }, [burst]);
  return (
    <span className={`en-wrap${burst ? ' en-pop' : ''}`}>
      <button type="button" {...props} onClick={onClick}>{children}</button>
      {burst && (
        <span aria-hidden="true">
          <span className="en-ring" />
          {BITS.map((i) => <i key={i} className="en-bit" style={{ '--a': `${i * (360 / BITS.length)}deg`, '--d': i % 2 ? '62px' : '44px' }} />)}
        </span>
      )}
    </span>
  );
}
