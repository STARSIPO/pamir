'use client';

import { ArrowUp } from 'lucide-react';

export function BackToTop({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        if (window.__lenis) window.__lenis.scrollTo(0);
        else window.scrollTo({ top: 0 });
        document.getElementById('main')?.focus({ preventScroll: true });
      }}
      className="inline-flex items-center gap-2 transition-colors hover:text-fg"
    >
      {label}
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
