import { useCallback, useEffect, useState } from 'react';

export function useMobileMenu() {
  const [open, setOpen] = useState(false);

  const close = useCallback(() => {
    setOpen(false);
    document.body.style.overflow = '';
  }, []);

  const toggle = useCallback(() => {
    setOpen((o) => {
      const next = !o;
      document.body.style.overflow = next ? 'hidden' : '';
      return next;
    });
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1024) close();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [close]);

  return { open, toggle, close };
}
