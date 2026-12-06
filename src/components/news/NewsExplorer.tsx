'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { NEWS_CATEGORIES, type NewsCategory } from '@/lib/news/types';
import type { NewsCardData } from '@/lib/news/card';
import { cn } from '@/lib/utils';
import { usePrefersReducedMotion } from '@/lib/useReducedMotion';
import { NewsCard } from './NewsCard';

type Filter = 'all' | NewsCategory;

/**
 * /news list: category tabs (filter without reloading), the featured story
 * large, the rest in a 3 / 2 / 1 column grid. Receives already-published
 * articles as card data (toCardData, server side), newest first, and only the
 * news slice of the dictionary.
 *
 * The tab strip is the ProjectsExplorer strip: full ARIA tabs (roving
 * tabIndex, Arrow / Home / End), a hairline under the strip with the active
 * bar drawn over it, a hover bar, and on phones an edge-to-edge scroller that
 * fades at the edges and centres the chosen tab. The list rises in only after
 * a switch — never on first load.
 */
export function NewsExplorer({
  cards,
  featuredSlug,
  locale,
  t,
}: {
  cards: NewsCardData[];
  featuredSlug?: string;
  locale: Locale;
  t: Dictionary['news'];
}) {
  const uid = useId();
  const reduce = usePrefersReducedMotion();
  const [filter, setFilter] = useState<Filter>('all');
  const [switched, setSwitched] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const tablist = useRef<HTMLDivElement>(null);

  const filters = useMemo<Filter[]>(
    () => ['all', ...NEWS_CATEGORIES.filter((c) => cards.some((a) => a.category === c))],
    [cards],
  );

  const { featured, rest } = useMemo(() => {
    const list = filter === 'all' ? cards : cards.filter((a) => a.category === filter);
    const f = filter === 'all' ? list.find((a) => a.slug === featuredSlug) ?? list[0] : list[0];
    return { featured: f, rest: list.filter((a) => a !== f) };
  }, [cards, featuredSlug, filter]);

  /*
   * On phones the tab strip scrolls sideways, edge to edge. Each edge fades
   * out only while tabs run past it: the fade grows with the distance still
   * to scroll (up to the gutter plus 1.5rem), so it is gone at either end and
   * never switches abruptly. The widths travel to the mask as --fade-s /
   * --fade-e; before hydration the CSS fallbacks match the resting state
   * (start clean, end faded). Same as ProjectsExplorer.
   */
  useEffect(() => {
    const list = tablist.current;
    if (!list) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rest = list.scrollWidth - list.clientWidth - list.scrollLeft;
      const fade = (parseFloat(getComputedStyle(list).paddingLeft) || 0) + 24;
      list.style.setProperty('--fade-s', `${Math.round(Math.min(Math.max(list.scrollLeft, 0), fade))}px`);
      list.style.setProperty('--fade-e', `${Math.round(Math.min(Math.max(rest, 0), fade))}px`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    list.addEventListener('scroll', schedule, { passive: true });
    // Web fonts and viewport changes move the tab widths.
    const ro = new ResizeObserver(schedule);
    ro.observe(list);
    tabs.current.forEach((el) => el && ro.observe(el));
    return () => {
      list.removeEventListener('scroll', schedule);
      ro.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [filters]);

  /** Centre the chosen tab in the phone strip, so its neighbours peek in from the faded edges. */
  function bringIntoView(i: number) {
    const list = tablist.current;
    const tab = tabs.current[i];
    if (!list || !tab) return;
    const max = list.scrollWidth - list.clientWidth;
    if (max <= 0) return;
    const l = list.getBoundingClientRect();
    const r = tab.getBoundingClientRect();
    const left = Math.min(max, Math.max(0, list.scrollLeft + r.left + r.width / 2 - (l.left + l.width / 2)));
    if (Math.abs(left - list.scrollLeft) >= 1) list.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' });
  }

  function select(next: Filter) {
    if (next === filter) return;
    setFilter(next);
    setSwitched(true);
    bringIntoView(filters.indexOf(next));
  }

  function onTabKey(e: KeyboardEvent<HTMLDivElement>) {
    const i = filters.indexOf(filter);
    const last = filters.length - 1;
    const next =
      e.key === 'ArrowRight' ? (i === last ? 0 : i + 1)
      : e.key === 'ArrowLeft' ? (i === 0 ? last : i - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : -1;
    if (next < 0) return;
    e.preventDefault();
    select(filters[next]);
    // The strip scrolls itself (smoothly); a focus scroll would cut it short.
    tabs.current[next]?.focus({ preventScroll: true });
  }

  const panelId = `${uid}-panel`;
  const tabId = (f: Filter) => `${uid}-tab-${f}`;

  return (
    <div>
      <div className="relative">
        <div
          ref={tablist}
          role="tablist"
          aria-label={t.list.filterLabel}
          onKeyDown={onTabKey}
          className={cn(
            // From md every tab fits on one line (measured: RU 687 of 692px at
            // 768px); flex-wrap is only a guard so a longer label wraps instead
            // of spilling past the container.
            'no-scrollbar -mx-[var(--gutter)] flex gap-x-9 overflow-x-auto px-[var(--gutter)] md:mx-0 md:flex-wrap md:gap-x-12 md:overflow-visible md:px-0 lg:gap-x-16',
            'max-md:[mask-image:linear-gradient(90deg,transparent,black_var(--fade-s,0px),black_calc(100%_-_var(--fade-e,2.75rem)),transparent)]',
          )}
        >
          {filters.map((f, i) => {
            const active = f === filter;
            return (
              <button
                key={f}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                id={tabId(f)}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={panelId}
                tabIndex={active ? 0 : -1}
                onClick={() => select(f)}
                className={cn(
                  'group/tab relative min-h-[3.75rem] shrink-0 whitespace-nowrap pb-5 pt-4 text-left font-display text-display-sm font-normal',
                  'transition-colors duration-500 ease-premium max-md:focus-visible:outline-offset-[-2px]',
                  active ? 'text-ink' : 'text-muted hover:text-ink',
                )}
              >
                {t.common.categories[f]}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-0 bottom-0 z-[1] h-px origin-left transition-[transform,background-color] duration-500 ease-premium',
                    active ? 'scale-x-100 bg-ink' : 'scale-x-0 bg-line/40 group-hover/tab:scale-x-100',
                  )}
                />
              </button>
            );
          })}
        </div>
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-line/15" />
      </div>

      <div id={panelId} role="tabpanel" aria-labelledby={tabId(filter)}>
        <div key={filter} className={cn(switched && 'motion-safe:animate-fade-up')}>
          {!featured ? (
            <p className="mt-16 font-display text-display-sm font-normal text-muted">{t.list.empty}</p>
          ) : (
            <>
              <div className="mt-14 md:mt-20">
                <NewsCard card={featured} locale={locale} t={t.common} featured priority headingLevel="h2" />
              </div>
              {rest.length > 0 && (
                <ul role="list" className="mt-section-sm grid grid-cols-1 gap-x-gutter gap-y-16 md:grid-cols-2 md:gap-y-20 lg:grid-cols-3">
                  {rest.map((a) => (
                    <li key={a.slug}>
                      <NewsCard card={a} locale={locale} t={t.common} headingLevel="h2" />
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
