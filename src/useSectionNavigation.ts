import { useEffect } from 'react';

/** Let the browser perform section scrolling without a JavaScript frame loop. */
export default function useSectionNavigation() {
  useEffect(() => {
    // The initial fragment can be resolved before React adds the sections.
    const initialTarget = document.getElementById(window.location.hash.slice(1));
    initialTarget?.scrollIntoView({ behavior: 'instant', block: 'start' });

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
      const hash = link?.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      event.preventDefault();
      const headerHeight = document.querySelector('header')?.getBoundingClientRect().height || 0;
      const limit = document.documentElement.scrollHeight - window.innerHeight;
      const top = Math.max(0, Math.min(limit, target.getBoundingClientRect().top + window.scrollY - headerHeight - 14));
      if (window.location.hash !== hash) window.history.pushState(null, '', hash);
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      window.scrollTo({
        top,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}

