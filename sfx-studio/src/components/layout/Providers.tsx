'use client';

import { SmoothScroll } from './SmoothScroll';
import { CustomCursor } from './CustomCursor';
import { MotionEngine } from './MotionEngine';

/**
 * Site-wide client behaviour. Framer Motion is not set up here: only the
 * testimonials slider and the lead form use it, and they bring their own
 * <MotionProvider> in their lazily loaded chunks.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SmoothScroll />
      <CustomCursor />
      <MotionEngine />
      {children}
    </>
  );
}
