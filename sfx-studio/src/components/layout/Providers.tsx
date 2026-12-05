'use client';

import { LazyMotion, MotionConfig } from 'framer-motion';
import { SmoothScroll } from './SmoothScroll';
import { CustomCursor } from './CustomCursor';
import { MotionEngine } from './MotionEngine';

/**
 * Framer Motion's animation features are only needed for the testimonials
 * slider and the form's success state, far below the fold: load them once the
 * page is idle (or on the first interaction), not during start-up.
 */
const loadFeatures = () =>
  new Promise<void>((resolve) => {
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

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <SmoothScroll />
        <CustomCursor />
        <MotionEngine />
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
