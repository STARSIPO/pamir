'use client';

import { useEffect, useRef } from 'react';

type Props = {
  value: number;
  /** The final value as the server formatted it, suffix included. */
  text: string;
  decimals?: number;
  suffix?: string;
  /** The locale's separators, for the frames in between. */
  decimal: string;
  group: string;
};

function format(n: number, decimals: number, decimal: string, group: string) {
  const [int, frac] = n.toFixed(decimals).split('.');
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, group);
  return frac ? grouped + decimal + frac : grouped;
}

/**
 * Counts up to `value` the first time it scrolls into view. The HTML always
 * contains the final number; numbers that start on screen are left as they
 * are. Frames are written straight to the DOM (no React re-render per frame),
 * and the formatting is done on the server, so the browser needs no Intl data
 * during start-up.
 */
export function Counter({ value, text, decimals = 0, suffix = '', decimal, group }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const write = (n: number) => {
      el.textContent = format(n, decimals, decimal, group) + suffix;
    };
    let raf = 0;
    let first = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (first) {
          first = false;
          const { top, bottom } = entry.boundingClientRect;
          if (top < window.innerHeight && bottom > 0) {
            io.disconnect(); // already on screen: keep the final value
            return;
          }
          write(0); // off-screen: start from zero, out of sight
          return;
        }
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min(1, (now - start) / 1800);
          if (p < 1) {
            write(value * (1 - Math.pow(1 - p, 4)));
            raf = requestAnimationFrame(step);
          } else {
            el.textContent = text;
          }
        };
        raf = requestAnimationFrame(step);
      },
      { rootMargin: '0px 0px -15% 0px' },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = text;
    };
  }, [value, text, decimals, suffix, decimal, group]);

  return (
    <span>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {text}
      </span>
    </span>
  );
}
