'use client';

import { useEffect, useRef } from 'react';

/**
 * Second copy of a marquee's content, needed for a seamless loop. It is made
 * in the browser (a DOM clone of the previous sibling) so the duplicate never
 * ships in the HTML or the RSC payload; the track starts moving once it
 * exists (`data-cloned`).
 */
export function MarqueeClone() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const source = el?.previousElementSibling;
    const track = el?.parentElement;
    if (!el || !source || !track) return;
    el.replaceChildren(...Array.from(source.cloneNode(true).childNodes));
    track.setAttribute('data-cloned', '');
    return () => {
      el.replaceChildren();
      track.removeAttribute('data-cloned');
    };
  }, []);

  return <div ref={ref} className="flex shrink-0 items-center" aria-hidden="true" inert />;
}
