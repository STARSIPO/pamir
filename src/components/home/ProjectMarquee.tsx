import type { CSSProperties } from 'react';
import { projects } from '@/content/projects';
import { cn } from '@/lib/utils';

/**
 * A slow band of project names in the display serif, between the first
 * screen and the first chapter: upright and outlined italic in turn, a brass
 * star between them. Decorative — every name is a link further down the page
 * — so the whole band is aria-hidden. Two identical runs slide by one run's
 * width (globals.css `.marquee-track`); it pauses under the pointer and
 * stands still under reduced motion.
 */
export function ProjectMarquee({ className }: { className?: string }) {
  // One name per complex: «Botanic Star 2 — блоки 3 и 4» → «Botanic Star 2».
  // Names are typeset with no-break spaces, so split on any whitespace.
  const names = Array.from(new Set(projects.map((p) => p.name.ru.split(/\s[—–]\s/u)[0].replace(/\s+/gu, ' '))));
  const run = [...names, ...names];

  return (
    <div
      aria-hidden="true"
      className={cn('marquee relative overflow-hidden border-y border-line/10 bg-canvas py-6 text-ink md:py-9', className)}
    >
      <div className="marquee-track" style={{ '--marquee-duration': '70s' } as CSSProperties}>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {run.map((name, i) => (
              <span key={`${copy}-${i}`} className="flex items-center">
                <span
                  className={cn(
                    'whitespace-nowrap px-6 font-display text-[clamp(3rem,1.6rem+5.4vw,8.5rem)] leading-none md:px-10',
                    i % 2 === 1 ? 'text-outline italic' : 'text-ink/90',
                  )}
                >
                  {name}
                </span>
                <Star />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Star() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-accent md:h-7 md:w-7">
      <path d="M12 0c.9 6.6 4.4 10.4 12 12-7.6 1.6-11.1 5.4-12 12-.9-6.6-4.4-10.4-12-12C7.6 10.4 11.1 6.6 12 0Z" fill="currentColor" />
    </svg>
  );
}
