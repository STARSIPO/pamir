'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { renderAllSections } from '@/lib/scroll';

/**
 * One lightweight engine for scroll-driven effects on server-rendered markup:
 *  • [data-reveal]   → sets `data-shown` once the element enters the viewport
 *  • [data-parallax] → translates its [data-parallax-inner] child while visible
 *  • in-page anchor clicks → renders lazily-rendered sections first, so smooth
 *    scrolling (Lenis or native) measures real positions
 * Re-scans after client-side navigations and DOM insertions.
 */
export function MotionEngine() {
  const pathname = usePathname();

  useEffect(() => {
    // Film grain (see .noise) once the page has loaded and the main thread is idle.
    const on = () => {
      const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number })
        .requestIdleCallback;
      const add = () => document.documentElement.classList.add('noise-on');
      if (idle) idle.call(window, add, { timeout: 2500 });
      else window.setTimeout(add, 1200);
    };
    if (document.readyState === 'complete') on();
    else window.addEventListener('load', on, { once: true });
    return () => window.removeEventListener('load', on);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.('a[href*="#"]')) renderAllSections();
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute('data-shown', '');
            reveal.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0 },
    );

    const visible = new Set<HTMLElement>();
    const parallax = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const el = e.target as HTMLElement;
        if (e.isIntersecting) visible.add(el);
        else visible.delete(el);
      }
      schedule();
    });

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      for (const el of visible) {
        const inner = el.firstElementChild as HTMLElement | null;
        if (!inner) continue;
        const r = el.getBoundingClientRect();
        const progress = (vh - r.top) / (vh + r.height); // 0 → entering, 1 → leaving
        const amount = Number(el.dataset.parallax) || 0;
        const y = (0.5 - Math.min(1, Math.max(0, progress))) * 2 * amount;
        inner.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(1.06)`;
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const seen = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll('[data-reveal]:not([data-shown])').forEach((el) => {
        if (!seen.has(el)) {
          seen.add(el);
          reveal.observe(el);
        }
      });
      if (!reduced) {
        document.querySelectorAll('[data-parallax]').forEach((el) => {
          if (!seen.has(el)) {
            seen.add(el);
            parallax.observe(el);
          }
        });
      }
    };
    scan();

    let pending = 0;
    const mo = new MutationObserver(() => {
      if (!pending) pending = requestAnimationFrame(() => ((pending = 0), scan()));
    });
    mo.observe(document.body, { childList: true, subtree: true });

    if (!reduced) {
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule, { passive: true });
    }

    return () => {
      reveal.disconnect();
      parallax.disconnect();
      mo.disconnect();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(pending);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [pathname]);

  return null;
}
