import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

/**
 * Shares one page of the site. Phones open the system share sheet (WhatsApp etc.);
 * computers copy the link. `path` defaults to the page you are on.
 */
export default function ShareButton({ path, title, label = 'Share', className = 'btn-ghost', style }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const share = async () => {
    const url = window.location.origin + (path || window.location.pathname);
    if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share({ title, url }); return; } catch (err) { if (err?.name === 'AbortError') return; }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy this link', url);
    }
  };

  return (
    <button type="button" className={className} style={style} onClick={share} aria-label={copied ? 'Link copied' : `${label}: ${title}`}>
      <Icon name={copied ? 'check' : 'link'} size={14} inline /> <span aria-live="polite">{copied ? 'Link copied' : label}</span>
    </button>
  );
}
