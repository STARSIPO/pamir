import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { getProject, projects } from '@/content/projects';
import { contact } from '@/content/site';
import { routes } from '@/i18n/routing';
import { getInventory } from '@/lib/inventory/repository';
import { typo, typesetName } from '@/lib/text';
import { telHref } from '@/lib/utils';
import { Media } from '@/components/ui/Media';
import { Arrow, Button } from '@/components/ui/Button';

/**
 * Home first screen — the premium redesign (2026-12).
 *
 *   ┌───────────────────────────────────────────────────────────────┐
 *   │ (transparent header)                                          │
 *   │                     Eco House, full-bleed                     │
 *   │ ── ЗАСТРОЙЩИК · КИШИНЁВ                                       │
 *   │ Жилые комплексы                                               │
 *   │ в Кишинёве            (italic)                                │
 *   │ subtitle                                  ┌ glass ──────────┐ │
 *   │ [ СМОТРЕТЬ ПРОЕКТЫ → ] ( СВЯЗАТЬСЯ )      │ ВЫБОР КВАРТИРЫ   │ │
 *   │                                           │ Botanic Star 2 … │ │
 *   │                                           └──────────────────┘ │
 *   │ ─────────────────────────────────────────────────────────────  │
 *   │ Eco House · Визуализация      │ Листайте вниз    +373 76 007 007│
 *   └───────────────────────────────────────────────────────────────┘
 *
 * Motion is CSS only. On load the photograph settles from a slow zoom and
 * the two title lines rise out of their masks; as the page scrolls away, the
 * photograph sinks and the copy lifts (scroll-driven, where supported).
 * Nothing waits for hydration, and under reduced motion it is all simply
 * there.
 *
 * The render is the LCP element: `priority`, no mask reveal, and it goes
 * through next/image (a CSS url() would miss the /pamir basePath).
 */
export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const project = getProject('eco-house');
  const src = project?.hero ?? project?.cover;
  const name = project?.name[locale] ?? '';
  const isRender = project?.coverKind === 'render';
  const sales = contact.phones.find((p) => p.number === contact.primaryPhone);
  const home = dict.design.home;
  const [lineA, lineB] = home.titleLines;

  // The way into the apartment selector: the first project that has one.
  const selectable = projects.find((p) => getInventory(p.slug));

  return (
    // At least one screen tall, and taller when the copy needs it: on a short
    // laptop (1366×768 in a browser) the copy would otherwise rise under the
    // header. ProjectHero grows the same way.
    <section className="relative flex min-h-[max(100svh,680px)] flex-col overflow-hidden bg-scrim text-white">
      <div className="hero-depart absolute inset-0 will-change-transform">
        <div className="absolute inset-0 animate-hero-zoom motion-reduce:animate-none">
          <Media
            src={src}
            alt={isRender ? `${name} — ${dict.design.render}` : name}
            fill
            priority
            // object-cover on a 16:9 frame: on any screen narrower than 16:9
            // the photo is drawn ~178vh wide, not 100vw — ask for that width
            // so a portrait phone does not upscale a 640px source.
            sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
            className="bg-scrim"
            imgClassName="object-[24%_50%] md:object-[32%_50%] lg:object-[40%_45%]"
          />
        </div>
      </div>

      {/* Darkening only where type sits: under the header, a deep bottom
          gradient, a lateral one behind the title. Phones get their own
          wash pinned to the text block. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-scrim/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[88%] bg-gradient-to-t from-scrim/90 via-scrim/50 via-45% to-transparent md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[80%] bg-gradient-to-r from-scrim/65 via-scrim/30 to-transparent md:block lg:w-[70%]"
      />

      <div className="relative z-10 flex flex-1 flex-col justify-end pt-[calc(var(--header-h)+1.5rem)]">
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-40 bottom-0 md:hidden"
            style={{ backgroundImage: PHONE_WASH }}
          />

          <div className="hero-depart-copy container relative">
            <p className="kicker flex items-center gap-4 text-white/85 animate-hero-in motion-reduce:animate-none" style={delay(0.15)}>
              <span aria-hidden="true" className="h-px w-12 bg-accent" />
              {dict.hero.badge}
            </p>

            {/* Two lines, each rising out of its own mask; the place is set
                in italic. The accessible name is the plain title. */}
            <h1 aria-label={dict.hero.title} className="mt-6 font-display text-hero font-normal md:mt-8">
              <span aria-hidden="true" className="hero-line">
                <span className="hero-rise" style={delay(0.2)}>
                  {typo(lineA)}
                </span>
              </span>
              <span aria-hidden="true" className="hero-line">
                <span className="hero-rise italic text-accent-strong" style={delay(0.34)}>
                  {typo(lineB)}
                </span>
              </span>
            </h1>

            <div className="mt-8 grid gap-8 md:mt-12 lg:grid-cols-12 lg:items-end lg:gap-gutter">
              <div className="animate-hero-in motion-reduce:animate-none lg:col-span-6 xl:col-span-5" style={delay(0.55)}>
                <p className="max-w-[44ch] text-pretty text-lead text-white/85">{typo(dict.hero.subtitle)}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <Button href={routes.projects(locale)} variant="primary" size="lg" arrow className="w-full sm:w-auto">
                    {dict.hero.ctaProjects}
                  </Button>
                  <Button href="#contact" variant="outlineLight" size="lg" className="w-full sm:w-auto">
                    {dict.hero.ctaContact}
                  </Button>
                </div>
              </div>

              {selectable && (
                <Link
                  href={routes.selector(locale, selectable.slug)}
                  className="glass-photo group hidden animate-hero-in p-6 transition-colors duration-500 ease-premium hover:bg-scrim/55 motion-reduce:animate-none md:block lg:col-span-4 lg:col-start-9 xl:col-start-9"
                  style={delay(0.7)}
                >
                  <span className="kicker flex items-center gap-3 text-white/75">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {home.selectorEyebrow}
                  </span>
                  <span className="mt-4 block font-display text-display-sm font-normal text-white">
                    {typesetName(selectable.name[locale])}
                  </span>
                  <span className="mt-1 block text-sm text-white/70">{selectable.district[locale]}</span>
                  <span className="mt-6 flex items-center justify-between gap-4 border-t border-white/15 pt-4 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-white">
                    {dict.inventory.common.cta}
                    <Arrow className="text-accent" />
                  </span>
                </Link>
              )}
            </div>
          </div>

          {/* Bottom rail: what the picture shows, the scroll cue, the sales
              number. */}
          <div className="container relative">
            <div
              className="mt-10 grid grid-cols-2 items-center gap-4 border-t border-white/20 py-4 animate-hero-in motion-reduce:animate-none md:mt-14 md:grid-cols-3 md:py-5"
              style={delay(0.85)}
            >
              <p className="label text-white/70">
                {name}
                {isRender && <> · {dict.design.render}</>}
              </p>
              <p aria-hidden="true" className="hidden items-center justify-center gap-3 text-white/60 md:flex">
                <span className="scroll-cue h-8 w-px bg-white/25 text-white" />
                <span className="kicker">{dict.common.scrollHint}</span>
              </p>
              <a
                href={telHref(contact.primaryPhone)}
                className="group inline-flex min-h-11 items-center justify-end gap-x-2 text-right text-sm text-white/75"
              >
                {sales && <span className="hidden sm:inline">{sales.label[locale]}</span>}
                <span className="link-line tabular whitespace-nowrap text-white">{contact.primaryPhone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Phone wash, measured from the top of the text block's backdrop (10rem above
 * the eyebrow): it eases in so it never reads as a band across the building,
 * and holds the white type above 4.5:1 on the white façade.
 */
const PHONE_WASH = `linear-gradient(to bottom,
  rgb(var(--scrim) / 0) 0,
  rgb(var(--scrim) / 0.1) 2.5rem,
  rgb(var(--scrim) / 0.3) 5rem,
  rgb(var(--scrim) / 0.5) 7.5rem,
  rgb(var(--scrim) / 0.66) 10rem,
  rgb(var(--scrim) / 0.74) 45%,
  rgb(var(--scrim) / 0.88) 100%)`;

function delay(s: number): CSSProperties {
  return { animationDelay: `${s}s` };
}
