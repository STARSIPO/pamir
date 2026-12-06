'use client';

import { cn } from '@/lib/cn';

/** Sets --mx/--my CSS vars from the pointer so `.spotlight` can glow under it. */
export function Spotlight({ className, children, as: Tag = 'div' }: { className?: string; children: React.ReactNode; as?: 'div' | 'article' | 'li' }) {
  return (
    <Tag
      className={cn('spotlight', className)}
      onPointerMove={(e: React.PointerEvent<HTMLElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </Tag>
  );
}
