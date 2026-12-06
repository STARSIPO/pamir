'use client';

import { useRef } from 'react';
import { useFinePointer, usePrefersReducedMotion } from '@/lib/motion';
import { cn } from '@/lib/cn';

/**
 * Pulls its child towards the pointer. Purely decorative: it only moves a
 * wrapper with transforms, so focus/keyboard behaviour is untouched.
 */
export function Magnetic({
  children,
  strength = 0.35,
  className,
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const active = fine && !reduced;

  const onMove = (e: React.PointerEvent) => {
    if (!active || !ref.current || !inner.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    inner.current.style.transform = `translate3d(${x * 0.35}px, ${y * 0.35}px, 0)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = '';
    if (inner.current) inner.current.style.transform = '';
  };

  return (
    <span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn(
        'inline-block transition-transform duration-500 ease-[var(--ease-out-expo)] will-change-transform',
        className,
      )}
    >
      <span ref={inner} className="block transition-transform duration-500 ease-[var(--ease-out-expo)]">
        {children}
      </span>
    </span>
  );
}
