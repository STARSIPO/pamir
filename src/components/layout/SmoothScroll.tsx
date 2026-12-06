'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { usePrefersReducedMotion } from '@/lib/useReducedMotion';
import { getLenis, setLenis } from '@/lib/smooth-scroll';

/**
 * Inertial wheel scrolling (Lenis). Native scroll position is kept, so sticky
 * elements, IntersectionObserver reveals and CSS scroll-driven animations all
 * keep working. Touch devices keep their native scroll (Lenis' default), and
 * reduced motion turns the whole thing off.
 */
export function SmoothScroll() {
  const reduce = usePrefersReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 0.9,
      // No extra offset: Lenis' scrollTo(element) already subtracts the
      // target's scroll-margin-top and the root's scroll-padding-top (which
      // globals.css sets to clear the compact header), so an in-page anchor
      // lands exactly where the native jump does under reduced motion.
      anchors: true,
      autoRaf: true,
    });
    setLenis(lenis);
    return () => {
      lenis.destroy();
      setLenis(null);
    };
  }, [reduce]);

  // Client navigation: land at the top without an animated trip there.
  useEffect(() => {
    if (window.location.hash) return;
    getLenis()?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
