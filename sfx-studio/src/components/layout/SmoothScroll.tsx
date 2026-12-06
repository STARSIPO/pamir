'use client';

import { useEffect } from 'react';
import type Lenis from 'lenis';
import { usePrefersReducedMotion } from '@/lib/motion';

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Lenis smooth scrolling, loaded after hydration (it is not needed for the
 * first paint). Disabled for prefers-reduced-motion and touch-only devices,
 * where native momentum scrolling feels better.
 */
export function SmoothScroll() {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let lenis: Lenis | undefined;
    let cancelled = false;
    import('lenis').then(({ default: LenisCtor }) => {
      if (cancelled) return;
      lenis = new LenisCtor({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        autoRaf: true,
        anchors: { offset: -72 },
        allowNestedScroll: true,
      });
      window.__lenis = lenis;
    });
    return () => {
      cancelled = true;
      lenis?.destroy();
      delete window.__lenis;
    };
  }, [reduced]);

  return null;
}
