import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scroll-in animation for `.reveal` elements (home / about / sections).
 *
 * BUG FIXED: this used to run ONCE (empty deps) from PublicLayout, so after
 * a client-side navigation to Home/About the new `.reveal` elements were
 * never observed and stayed at opacity:0 until a hard refresh. It now:
 *   1. re-runs on every route change (pathname),
 *   2. watches the DOM (MutationObserver) so content that mounts late —
 *      loader data, dangerouslySetInnerHTML, lazy chunks — is picked up too,
 *   3. reveals anything already in/above the viewport immediately, and
 *   4. has a safety timer so nothing can stay invisible if
 *      IntersectionObserver is unavailable.
 */
export function useScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const show = (el) => el.classList.add('visible');

    // No IntersectionObserver (very old browsers) → just show everything.
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach(show);
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            show(e.target);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.06 },
    );

    const seen = new WeakSet();
    const scan = () => {
      document.querySelectorAll('.reveal:not(.visible)').forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        // Already on screen (or scrolled past) → reveal right away, no waiting on the observer.
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > -50) show(el);
        else io.observe(el);
      });
    };

    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    // Safety net: whatever is still hidden after 2.5s gets shown.
    const timer = window.setTimeout(() => {
      document.querySelectorAll('.reveal:not(.visible)').forEach(show);
    }, 2500);

    return () => {
      io.disconnect();
      mo.disconnect();
      window.clearTimeout(timer);
    };
  }, [pathname]);
}
