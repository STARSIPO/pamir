import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { chooseSteps } from '@/content/home';
import { contact } from '@/content/site';
import { routes } from '@/i18n/routing';
import { typo } from '@/lib/text';
import { telHref } from '@/lib/utils';

/**
 * 05 — «Как выбрать квартиру», on the light surface. Three steps, each one
 * sentence; the first two carry the action they name (the catalogue, the
 * sales number), the third leads into the contact section right below.
 *
 *   05 ────────────────────────────────────────────────────────────
 *   Как выбрать квартиру
 *
 *   ─────────────────  ─────────────────  ─────────────────
 *   1                  2                  3
 *   Посмотрите         Обсудите варианты  Согласуйте просмотр
 *   проекты            с менеджером       и дальнейшие действия
 *   one sentence       one sentence       one sentence
 *   Смотреть проекты → Позвонить: …
 *
 * Tablets and desktops set the three side by side, with two title lines
 * reserved so every sentence starts on one line; phones read a list with the
 * numeral in its own column.
 */
export function Steps({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const actions = [
    <Button key="projects" href={routes.projects(locale)} variant="ghost" arrow>
      {dict.hero.ctaProjects}
    </Button>,
    <Button key="call" href={telHref(contact.primaryPhone)} variant="ghost">
      {dict.common.call}: <span className="tabular">{contact.primaryPhone}</span>
    </Button>,
  ];

  return (
    <Section tone="light" id="steps">
      <SectionHeading index="05" eyebrow={dict.design.home.stepsEyebrow} title={dict.steps.chooseTitle} size="lg" />

      {/* From md the three steps share their row tracks (subgrid): a title
          that wraps to two lines moves every sentence down with it, and one
          that fits on a line leaves no reserved gap. */}
      <ol className="mt-12 grid border-b border-line/15 md:mt-20 md:grid-cols-3 md:gap-x-gutter md:border-b-0">
        {chooseSteps.map((s, i) => (
          <Reveal
            as="li"
            key={s.n}
            delay={i * 0.08}
            className="group relative grid grid-cols-[3.75rem_minmax(0,1fr)] items-baseline gap-x-3 border-t border-line/20 py-8 md:row-span-4 md:grid-cols-1 md:grid-rows-subgrid md:items-start md:py-0 md:pt-8"
          >
            <span
              aria-hidden="true"
              className="absolute -top-px left-0 h-px w-14 bg-accent transition-[width] duration-700 ease-premium group-hover:w-full"
            />
            <span
              aria-hidden="true"
              className="row-span-3 font-display text-[clamp(2.75rem,1.6rem+3.4vw,5.5rem)] italic leading-[0.9] tabular text-accent md:row-span-1"
            >
              {s.n.padStart(2, '0')}
            </span>
            <h3 className="col-start-2 font-display text-display-sm font-medium text-balance text-ink md:col-start-1 md:mt-10">
              {typo(s.title[locale])}
            </h3>
            <p className="col-start-2 mt-3 max-w-[36ch] text-pretty text-base leading-relaxed text-muted md:col-start-1">
              {typo(s.text[locale])}
            </p>
            <div className="col-start-2 md:col-start-1">{actions[i] && <div className="mt-4">{actions[i]}</div>}</div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
