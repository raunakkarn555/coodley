import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { isStaticPath } from '../config/navigation';

/**
 * Wires up links inside content injected via dangerouslySetInnerHTML
 * (ported legacy HTML — home / about):
 *  - <a href="/internal/"> → client-side navigation (no full reload)
 *  - [data-href="/internal/"] cards → navigate on click / Enter
 * Static files (e.g. the Progress Tracker) keep their normal full-page load.
 * No inline `onclick` is used anywhere, so this works under our strict CSP.
 */
export function useContentLinks(rootId) {
  const navigate = useNavigate();

  useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root) return undefined;

    const go = (href, e) => {
      if (!href || !href.startsWith('/') || href.startsWith('//') || isStaticPath(href)) return false;
      if (/\.[a-z0-9]+(\?|#|$)/i.test(href)) return false; // real file (pdf, xml…)
      e.preventDefault();
      navigate(href);
      return true;
    };

    const onClick = (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const link = e.target.closest('a[href]');
      if (link) {
        if (link.target === '_blank') return;
        go(link.getAttribute('href'), e);
        return;
      }
      const card = e.target.closest('[data-href]');
      if (card) go(card.getAttribute('data-href'), e);
    };

    const onKey = (e) => {
      if (e.key !== 'Enter') return;
      const card = e.target.closest('[data-href]');
      if (card && !e.target.closest('a[href]')) go(card.getAttribute('data-href'), e);
    };

    root.addEventListener('click', onClick);
    root.addEventListener('keydown', onKey);
    return () => {
      root.removeEventListener('click', onClick);
      root.removeEventListener('keydown', onKey);
    };
  }, [rootId, navigate]);
}
