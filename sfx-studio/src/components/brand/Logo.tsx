import { useId } from 'react';
import { cn } from '@/lib/cn';

/** SFX Studio wordmark: geometric "SFX" mark + label. Follows currentColor. */
export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  // Unique gradient id: the logo appears several times per page.
  const gid = `sfx-g-${useId().replace(/:/g, '')}`;
  return (
    <span className={cn('inline-flex items-center gap-2.5 whitespace-nowrap', className)}>
      <svg viewBox="0 0 40 40" className="h-8 w-8 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#a28bff" />
            <stop offset="1" stopColor="#5b3df5" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="11" fill={`url(#${gid})`} />
        <path
          d="M12 26.5c1.3 1.2 3.1 1.9 5 1.9 2.6 0 4.2-1.2 4.2-3 0-4.2-8.8-2.4-8.8-8 0-2.6 2.3-4.6 5.8-4.6 1.9 0 3.5.5 4.8 1.5"
          fill="none"
          stroke="#fff"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path d="m24.5 20.5 5.5 7.5m0-7.5-5.5 7.5" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
      {!compact && (
        <span className="font-display text-[15px] font-medium tracking-[-0.02em]">
          SFX<span className="text-fg-3"> Studio</span>
        </span>
      )}
    </span>
  );
}
