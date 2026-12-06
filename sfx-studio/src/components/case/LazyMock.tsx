'use client';

import { useEffect, useRef, useState, type ComponentType } from 'react';
import type { CoverKind } from '@/data/cases';
import { cn } from '@/lib/cn';

type MockComponent = ComponentType<{ kind: CoverKind }>;

/** Loads and renders a cover's UI mock-up once it is near the viewport. */
export function LazyMock({ kind }: { kind: CoverKind }) {
  const ref = useRef<HTMLDivElement>(null);
  const [MockView, setMockView] = useState<MockComponent | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelled = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        import('./Mock').then((m) => {
          if (!cancelled) setMockView(() => m.Mock);
        });
      },
      { rootMargin: '60% 0px' },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        'absolute inset-0 flex items-center justify-center p-[7%] transition-[opacity,transform] duration-700 ease-[var(--ease-out-expo)]',
        MockView ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
      )}
    >
      {MockView && <MockView kind={kind} />}
    </div>
  );
}
