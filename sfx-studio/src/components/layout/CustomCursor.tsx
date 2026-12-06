'use client';

import { useEffect, useRef, useState } from 'react';
import { useFinePointer, usePrefersReducedMotion } from '@/lib/motion';

/**
 * Two-layer cursor: a precise dot and a lagging ring that grows over
 * interactive elements. Elements can set `data-cursor="Label"` to show text.
 * Only on fine pointers and when motion is allowed.
 */
export function CustomCursor() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const enabled = fine && !reduced;
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  const [state, setState] = useState<'idle' | 'hover' | 'label' | 'hidden'>('hidden');

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add('has-cursor');

    const pos = { x: -100, y: -100 };
    const lag = { x: -100, y: -100 };
    let raf = 0;

    const tick = () => {
      lag.x += (pos.x - lag.x) * 0.18;
      lag.y += (pos.y - lag.y) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${lag.x}px, ${lag.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      const target = e.target as Element | null;
      const labelled = target?.closest<HTMLElement>('[data-cursor]');
      if (labelled) {
        setLabel(labelled.dataset.cursor || '');
        setState('label');
        return;
      }
      const interactive = target?.closest('a, button, [role="button"], label, input, textarea, select, summary');
      if (interactive && (interactive.matches('input, textarea, select'))) {
        setState('hidden');
      } else {
        setState(interactive ? 'hover' : 'idle');
      }
    };
    const onLeave = () => setState('hidden');

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      root.classList.remove('has-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;

  const ringSize = state === 'label' ? 88 : state === 'hover' ? 54 : 34;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70]">
      <div ref={ring} className="absolute left-0 top-0 will-change-transform">
        <div
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-300 ease-[var(--ease-out-expo)]"
          style={{
            width: ringSize,
            height: ringSize,
            opacity: state === 'hidden' ? 0 : 1,
            borderColor: state === 'label' ? 'transparent' : 'rgb(255 255 255 / 0.35)',
            backgroundColor: state === 'label' ? 'var(--color-accent)' : state === 'hover' ? 'rgb(124 92 255 / 0.12)' : 'transparent',
          }}
        >
          <span
            className="text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-opacity duration-200"
            style={{ opacity: state === 'label' ? 1 : 0 }}
          >
            {label}
          </span>
        </div>
      </div>
      <div ref={dot} className="absolute left-0 top-0 will-change-transform">
        <div
          className="h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white transition-opacity duration-200"
          style={{ opacity: state === 'idle' || state === 'hover' ? 1 : 0 }}
        />
      </div>
    </div>
  );
}
