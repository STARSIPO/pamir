'use client';

import { useEffect } from 'react';

/**
 * Scroll-scrubbed timeline for the Process section (GSAP + ScrollTrigger).
 * Works on the server-rendered markup inside #process: scales
 * [data-process-line] and lights up each [data-step]. GSAP is only downloaded
 * when the section is about a viewport away, so it never competes with the
 * first render.
 */
export function ProcessAnimator() {
  useEffect(() => {
    const el = document.querySelector<HTMLElement>('[data-process-root]');
    if (!el) return;
    const line = el.querySelector<HTMLElement>('[data-process-line]');
    const steps = Array.from(el.querySelectorAll<HTMLElement>('[data-step]'));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      steps.forEach((s) => s.setAttribute('data-active', 'true'));
      if (line) line.style.transform = 'scaleY(1)';
      return;
    }

    let cleanup = () => {};
    let cancelled = false;

    const start = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = window.__lenis;
      const onLenis = () => ScrollTrigger.update();
      lenis?.on('scroll', onLenis);

      const ctx = gsap.context(() => {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 60%', end: 'bottom 70%', scrub: 0.6 },
          },
        );
        steps.forEach((step) => {
          ScrollTrigger.create({
            trigger: step,
            start: 'top 65%',
            onEnter: () => step.setAttribute('data-active', 'true'),
            onLeaveBack: () => step.removeAttribute('data-active'),
          });
          gsap.fromTo(
            step.querySelector('[data-body]'),
            { opacity: 0, x: 32 },
            { opacity: 1, x: 0, ease: 'power3.out', scrollTrigger: { trigger: step, start: 'top 85%', end: 'top 55%', scrub: 0.6 } },
          );
        });
      }, el);

      // Sections above render lazily (content-visibility) and can change the
      // page height: keep trigger positions in sync.
      let timer = 0;
      const resize = new ResizeObserver(() => {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
      });
      resize.observe(document.body);

      cleanup = () => {
        resize.disconnect();
        window.clearTimeout(timer);
        lenis?.off('scroll', onLenis);
        ctx.revert();
      };
    };

    const section = el.closest('section') ?? el;
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        near.disconnect();
        void start();
      },
      { rootMargin: '100% 0px' },
    );
    near.observe(section);

    return () => {
      cancelled = true;
      near.disconnect();
      cleanup();
    };
  }, []);

  return null;
}
