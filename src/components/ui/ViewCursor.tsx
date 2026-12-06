'use client';

import { useRef } from 'react';
import type { PointerEvent, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * A brass bubble that follows a fine pointer across a picture ("Смотреть").
 * Purely decorative: the picture sits inside a link that already carries the
 * name, so the bubble is aria-hidden, never takes input, and touch screens
 * (coarse pointers) never see it. Position and scale travel as custom
 * properties on the frame — no React state, no re-render per move.
 */
export function ViewCursor({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--cx', `${e.clientX - r.left}px`);
    el.style.setProperty('--cy', `${e.clientY - r.top}px`);
    el.style.setProperty('--cs', '1');
  };
  const leave = () => ref.current?.style.setProperty('--cs', '0');

  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={cn('relative', className)}>
      {children}
      <span
        aria-hidden="true"
        className="view-cursor flex h-24 w-24 items-center justify-center rounded-full bg-cta text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-cta-fg"
      >
        {label}
      </span>
    </div>
  );
}
