import { useEffect } from 'react';
import Lenis from 'lenis';

let lenisInstance = null;

/** Starts Lenis smooth scrolling (skipped for reduced-motion users). */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenisInstance = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);
}

const NAV_OFFSET = -72;

/** Scrolls to a section id ('top' scrolls to the top). Works with or without Lenis. */
export function scrollToId(id) {
  if (id === 'top') {
    if (lenisInstance) lenisInstance.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(el, { offset: NAV_OFFSET });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + NAV_OFFSET;
    window.scrollTo({ top, behavior: 'smooth' });
  }
  if (history.replaceState) history.replaceState(null, '', `#${id}`);
}
