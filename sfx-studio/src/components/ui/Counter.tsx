'use client';

import { useEffect, useRef } from 'react';

const formatters = new Map<string, Intl.NumberFormat>();
function formatter(locale: string, decimals: number) {
  const key = `${locale}|${decimals}`;
  let fmt = formatters.get(key);
  if (!fmt) {
    fmt = new Intl.NumberFormat(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    formatters.set(key, fmt);
  }
  return fmt;
}

/**
 * Counts up to `value` the first time it scrolls into view. The HTML always
 * contains the final number; numbers that start on screen are left as they
 * are. Frames are written straight to the DOM — no React re-render per frame.
 */
export function Counter({ value, decimals = 0, suffix = '', locale }: { value: number; decimals?: number; suffix?: string; locale: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const text = formatter(locale, decimals).format(value) + suffix;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fmt = formatter(locale, decimals);
    const write = (n: number) => {
      el.textContent = fmt.format(n) + suffix;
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
          write(value * (1 - Math.pow(1 - p, 4)));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { rootMargin: '0px 0px -15% 0px' },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      write(value);
    };
  }, [value, decimals, suffix, locale]);

  return (
    <span>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {text}
      </span>
    </span>
  );
}
