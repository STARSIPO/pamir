import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { getStats } from '@/content/home';
import { routes } from '@/i18n/routing';
import { typo } from '@/lib/text';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { Counter } from '@/components/ui/Counter';
import { Media } from '@/components/ui/Media';
import { ScrollText } from '@/components/ui/ScrollText';

/**
 * 03 — «О компании»: one statement, set large in the serif, that lights up
 * word by word as it is read; then a tall atmospheric picture beside the
 * company's figures (derived from the catalogue, never typed in) and the way
 * to the company page.
 *
 *   03 О КОМПАНИИ ───────────────────────────────────────────────
 *   Pamir Construct — строительная компания из Кишинёва.
 *   Ведём полный цикл строительства жилых комплексов…   (scroll-lit)
 *
 *   ┌──────────────┐           4                2
 *   │  picture     │           Сданных объектов  В строительстве
 *   │  (parallax)  │           ──────────────────────────────────
 *   └──────────────┘           Подробнее о компании →
 *
 * The picture is a stock photograph: atmosphere only, never captioned as a
 * project (DESIGN-SYSTEM §5).
 */
export function HomeAbout({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const stats = getStats();

  return (
    <Section tone="canvas" id="about" aria-labelledby="about-title" className="overflow-hidden">
      <div className="flex items-center gap-4">
        <Reveal className="flex shrink-0 items-baseline gap-3 text-muted">
          <span className="font-display text-[1.25rem] italic leading-none tabular text-accent">03</span>
          <h2 id="about-title" className="kicker">
            {dict.design.home.aboutEyebrow}
          </h2>
        </Reveal>
        <span aria-hidden="true" className="rule-draw h-px flex-1 bg-line/15" />
      </div>

      <ScrollText
        text={dict.about.lead}
        className="mt-10 max-w-[26ch] text-balance font-display text-display-lg font-normal text-ink md:mt-14 lg:max-w-[30ch]"
      />

      <div className="mt-16 grid gap-y-12 md:mt-24 lg:grid-cols-12 lg:gap-x-gutter">
        <Reveal variant="mask" className="lg:col-span-5">
          <div className="parallax relative aspect-[4/5] overflow-hidden md:aspect-[16/10] lg:aspect-[4/5]">
            <Media
              src="/photos/hero-residential.jpg"
              alt=""
              fill
              position="62% 50%"
              sizes="(max-width: 1023px) 100vw, 42vw"
            />
          </div>
        </Reveal>

        <div className="flex flex-col justify-end lg:col-span-6 lg:col-start-7">
          <dl className="grid grid-cols-2 gap-x-gutter">
            {stats.map((s, i) => (
              // Figure above its label on screen; the label first in the DOM
              // (a <dt> has to precede its <dd>).
              <Reveal key={s.label.ru} delay={i * 0.08} className="flex flex-col-reverse gap-4 border-t border-line/15 pt-6">
                <dt className="text-pretty text-base text-muted">{typo(s.label[locale])}</dt>
                <dd className="font-display text-[clamp(4.5rem,2.5rem+6vw,9rem)] font-normal leading-[0.85] text-ink">
                  <Counter value={s.value} locale={locale} />
                </dd>
              </Reveal>
            ))}
          </dl>

          <Reveal delay={0.12} className="mt-12 border-t border-line/15 pt-8 md:mt-16">
            <p className="max-w-[46ch] text-pretty text-lead text-muted">{typo(dict.featured.subtitle)}</p>
            <Button href={routes.company(locale)} variant="outline" arrow className="mt-8">
              {dict.about.cta}
            </Button>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
