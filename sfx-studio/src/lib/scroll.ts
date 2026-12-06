'use client';

/**
 * Sections below the fold use `content-visibility: auto`, so their heights are
 * estimates until rendered. Render them all (once) before measuring a scroll
 * target, otherwise a smooth scroll would land in the wrong place.
 */
export function renderAllSections() {
  const root = document.documentElement;
  if (root.classList.contains('cv-off')) return;
  root.classList.add('cv-off');
  void root.offsetHeight; // apply real heights now
}

/** Smoothly scroll to an element id, through Lenis when it is active. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  renderAllSections();
  if (window.__lenis) {
    // Lenis honours the root's `scroll-padding-top` (the fixed header's height).
    window.__lenis.scrollTo(el);
  } else {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
  history.replaceState(null, '', `#${id}`);
  // Move focus for keyboard & screen-reader users without jumping.
  const heading = el.querySelector<HTMLElement>('h2, h1') ?? el;
  if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
  heading.focus({ preventScroll: true });
  return true;
}
