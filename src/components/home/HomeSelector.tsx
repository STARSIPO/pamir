import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { projects } from '@/content/projects';
import { routes } from '@/i18n/routing';
import { getInventory } from '@/lib/inventory/repository';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { ArrowLabel } from '@/components/ui/Button';
import { SelectorTeaser } from '@/components/inventory/selector/SelectorTeaser';

/**
 * 02 — «Выбор квартиры онлайн» on the ivory paper: the interactive selector
 * of the first project that has one, brought up to the homepage.
 *
 *   02 ВЫБОР КВАРТИРЫ ─────────────────────────── Botanic Star 2 →
 *   Выберите квартиру          ┌─────────────────────────────────┐
 *   на интерактивной схеме     │  scheme of the complex          │
 *   …                          └─────────────────────────────────┘
 *
 * The opener is a label row only (number, name, hairline, the project it
 * belongs to); the teaser title below is the section's h2. The teaser itself
 * (scheme, stock figures, the way in) is the component the project page
 * uses. Renders nothing when no project has a selector.
 */
export function HomeSelector({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const project = projects.find((p) => getInventory(p.slug));
  if (!project) return null;

  return (
    <Section tone="light" id="selector" aria-labelledby="selector-title">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <Reveal className="flex shrink-0 items-baseline gap-3 text-muted">
          <span className="font-display text-[1.25rem] italic leading-none tabular text-accent">02</span>
          <span className="kicker">{dict.design.home.selectorEyebrow}</span>
        </Reveal>
        <span aria-hidden="true" className="rule-draw hidden h-px flex-1 bg-line/15 sm:block" />
        <Reveal delay={0.06} className="w-full sm:w-auto">
          <Link href={routes.project(locale, project.slug)} className="group inline-flex min-h-11 items-center text-ink">
            <ArrowLabel>{project.name[locale]}</ArrowLabel>
          </Link>
        </Reveal>
      </div>
      <SelectorTeaser
        locale={locale}
        dict={dict}
        projectSlug={project.slug}
        headingAs="h2"
        headingId="selector-title"
        className="mt-10 md:mt-16"
      />
    </Section>
  );
}
