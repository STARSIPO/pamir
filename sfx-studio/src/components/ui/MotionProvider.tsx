'use client';

import { LazyMotion, MotionConfig } from 'framer-motion';

let features: Promise<typeof import('@/lib/motion-features').default> | undefined;

/**
 * Framer Motion's animation features are only needed once the slider or the
 * form animates: load them once the page is idle (or on the first
 * interaction), not during start-up. One load for every <MotionProvider>.
 */
function loadFeatures() {
  features ??= new Promise<void>((resolve) => {
    const events = ['pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'] as const;
    let timer = 0;
    const done = () => {
      window.clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, done));
      resolve();
    };
    events.forEach((e) => window.addEventListener(e, done, { once: true, passive: true }));
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number })
      .requestIdleCallback;
    timer = window.setTimeout(() => (idle ? idle.call(window, done, { timeout: 2000 }) : done()), 2500);
  }).then(() => import('@/lib/motion-features').then((mod) => mod.default));
  return features;
}

/**
 * Framer Motion context for the components that animate with it: the
 * testimonials slider and the lead form. Both load as separate chunks
 * (see sections/lazy.tsx), so Framer Motion stays out of the start-up bundle.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
