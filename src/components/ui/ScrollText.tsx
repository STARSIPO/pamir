'use client';

import { useEffect, useRef } from 'react';
import type { CSSProperties, ElementType } from 'react';
import { typo } from '@/lib/text';
import { usePrefersReducedMotion } from '@/lib/useReducedMotion';

/**
 * A statement that lights up as it is read: every word starts dim and comes
 * to full strength as the block travels up the viewport, in reading order.
 *
 * One custom property does the work. The block's scroll progress (0…1) is
 * written to `--p` once per frame; each word's opacity is a CSS clamp() of
 * `--p` against its own index (`.st-word`, globals.css), so React never
 * re-renders while scrolling.
 *
 * Fail-safe: the server HTML has no `--p`, and the CSS default is 1 — without
 * JS, or under reduced motion, the text is simply there at full strength.
 * Screen readers get ordinary text (the spans carry no roles).
 */
export function ScrollText({
  text,
  className,
  as: Tag = 'p',
  id,
}: {
  text: string;
  className?: string;
  as?: ElementType;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // 0 when the top edge reaches 88% of the viewport, 1 when the bottom
      // edge passes 48%: the sweep finishes while the block is still in view.
      const start = vh * 0.88;
      const end = vh * 0.48;
      const span = r.height + (start - end);
      const p = Math.min(1, Math.max(0, (start - r.top) / span));
      el.style.setProperty('--p', p.toFixed(3));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      el.style.removeProperty('--p');
    };
  }, [reduce]);

  // Split on breaking whitespace only, after typo(): words tied by a no-break
  // space travel as one unit, like splitWords().
  const parts = typo(text).split(/([^\S  ]+)/);
  const count = parts.filter((p) => p && !/^[^\S  ]+$/.test(p)).length;
  let index = 0;

  return (
    <Tag ref={ref} id={id} className={className} style={{ '--n': count } as CSSProperties}>
      {parts.map((part, i) => {
        if (!part) return null;
        if (/^[^\S  ]+$/.test(part)) return part;
        const n = index++;
        return (
          <span key={i} className="st-word" style={{ '--i': n } as CSSProperties}>
            {part}
          </span>
        );
      })}
    </Tag>
  );
}
