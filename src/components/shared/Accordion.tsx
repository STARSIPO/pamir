'use client';

import { useId, useRef, useState, useSyncExternalStore } from 'react';
import type { KeyboardEvent } from 'react';
import type { Locale } from '@/i18n/config';
import type { FaqItem } from '@/content/types';
import { cn } from '@/lib/utils';
import { typo } from '@/lib/text';

const pad = (n: number) => String(n).padStart(2, '0');
const noop = () => () => {};

/**
 * Without JavaScript the toggles do nothing, so every answer is shown open and
 * the plus marks, which would promise a toggle, are hidden. Scoped to this
 * component through [data-accordion].
 */
const NO_JS_CSS =
  '[data-accordion] [role=region]{grid-template-rows:1fr!important}' +
  '[data-accordion] [role=region] p{opacity:1!important}' +
  '[data-accordion] [data-accordion-mark]{visibility:hidden}';

/**
 * FAQ accordion — hairline rows, a light display question and a thin plus
 * that turns into a cross.
 *
 *   01   Как выбрать квартиру?                                    ＋
 *   ──────────────────────────────────────────────────────────────────
 *
 * The answer opens with a grid-template-rows 0fr → 1fr transition (no measured
 * heights, no JS animation), so the first answer, open by default, is visible
 * in the server HTML. Closed answers stay in the DOM for crawlers; once the
 * page has hydrated they are `inert`, which takes them out of the tab order and
 * the accessibility tree. The server HTML carries no `inert`, so with JS off a
 * <noscript> style can show every answer (readable, selectable, reachable by a
 * screen reader). With JS the look is unchanged: closed rows are 0fr and
 * transparent either way.
 *
 * Keyboard: Enter/Space toggle (native button); ↑/↓ move between questions,
 * Home/End jump to the first/last one.
 *
 * `headingLevel` — the questions' heading level, so the outline stays
 * continuous (h2 right under a page's h1; h3 inside a titled section).
 */
export function Accordion({
  items,
  locale,
  headingLevel = 'h3',
}: {
  items: FaqItem[];
  locale: Locale;
  headingLevel?: 'h2' | 'h3';
}) {
  const Heading = headingLevel;
  const [open, setOpen] = useState<number>(0);
  // False in the server render and during hydration, true after it.
  const hydrated = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  const baseId = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const last = items.length - 1;
    const next =
      e.key === 'ArrowDown' ? (i === last ? 0 : i + 1)
      : e.key === 'ArrowUp' ? (i === 0 ? last : i - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : -1;
    if (next < 0) return;
    e.preventDefault();
    buttons.current[next]?.focus();
  }

  return (
    <div data-accordion="" className="border-b border-line/15">
      <noscript>
        <style dangerouslySetInnerHTML={{ __html: NO_JS_CSS }} />
      </noscript>
      {items.map((item, i) => {
        const isOpen = open === i;
        const buttonId = `${baseId}-q${i}`;
        const panelId = `${baseId}-a${i}`;
        return (
          <div key={i} className="border-t border-line/15">
            <Heading>
              <button
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                // The focus ring is drawn inside the row: the global 4px offset
                // would lay its lower edge across the first line of an open answer.
                className="group -mx-3 flex w-[calc(100%+1.5rem)] items-start gap-4 px-3 py-5 text-left focus-visible:outline-offset-[-2px] md:gap-6 md:py-6"
              >
                {/* Decorative index: kept out of the button's accessible name. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'w-7 shrink-0 pt-[0.3em] font-display text-[1.125rem] italic tabular transition-colors duration-300 ease-premium md:w-9 md:text-[1.25rem]',
                    isOpen ? 'text-accent-strong' : 'text-accent',
                  )}
                >
                  {pad(i + 1)}
                </span>
                {/* Hover tints the question in accent-strong (AA on every
                    ground: ~8:1 on the light section, ~9:1 on the dark one). */}
                <span className="min-w-0 flex-1 font-display text-display-sm font-normal text-balance text-ink transition-colors duration-300 ease-premium group-hover:text-accent-strong">
                  {typo(item.q[locale])}
                </span>
                {/* Thin plus → cross. Two 1px bars; the pair turns 45°. */}
                <span
                  aria-hidden="true"
                  data-accordion-mark=""
                  className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center text-ink transition-colors duration-300 ease-premium group-hover:text-accent-strong"
                >
                  <span
                    className={cn(
                      'relative block h-4 w-4 transition-transform duration-400 ease-premium',
                      isOpen && 'rotate-45',
                    )}
                  >
                    <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
                    <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current" />
                  </span>
                </span>
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={hydrated && !isOpen}
              className={cn(
                'grid transition-[grid-template-rows] duration-400 ease-premium',
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
              )}
            >
              <div className="overflow-hidden">
                {/* pl-10 / md:pl-14: the answer starts under the question
                    (index column + gap). */}
                <p
                  className={cn(
                    'max-w-prose pb-7 pl-10 pr-2 text-pretty text-base leading-relaxed text-muted transition-opacity duration-300 ease-premium md:pb-8 md:pl-14 md:pr-12 md:text-[1.0625rem]',
                    isOpen ? 'opacity-100' : 'opacity-0',
                  )}
                >
                  {typo(item.a[locale])}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
