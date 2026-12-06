import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { advantages } from '@/content/home';
import { NBSP, splitWords, typo } from '@/lib/text';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { Media } from '@/components/ui/Media';

/**
 * 04 — «Почему Pamir Construct», on the lighter green plane.
 *
 *   04 ПРЕИМУЩЕСТВА ──────────────
 *   Почему                         01  Сданные дома
 *   Pamir Construct                    В секторе Ботаника уже сданы …
 *   ┌────────────┐                 ─────────────────────────────────
 *   │  picture   │  (pinned)       02  Отопление и парковка
 *   └────────────┘                     …
 *
 * From lg the heading and the picture stay pinned while the reasons scroll
 * past them. Every reason restates a fact from the catalogue (see
 * `advantages` in src/content/home.ts): no figures, no slogans. The picture
 * is a stock photograph — atmosphere only, no project caption.
 */
export function HomeWhy({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section tone="alt" id="why" aria-labelledby="why-title">
      <div className="grid gap-y-14 lg:grid-cols-12 lg:gap-x-gutter">
        <div className="lg:sticky lg:top-[calc(var(--header-h-compact)+2.5rem)] lg:col-span-5 lg:self-start">
          <Reveal className="flex items-baseline gap-3 text-muted">
            <span className="font-display text-[1.25rem] italic leading-none tabular text-accent">04</span>
            <span className="kicker">{dict.design.home.whyEyebrow}</span>
          </Reveal>
          <Reveal stagger className="mt-6 md:mt-9">
            <h2 id="why-title" className="max-w-[14ch] font-display text-display-lg font-normal text-balance text-ink">
              {splitWords(dict.why.title)}
            </h2>
          </Reveal>
          <Reveal variant="mask" delay={0.1} className="mt-10 hidden lg:block">
            <div className="parallax relative aspect-[5/4] overflow-hidden">
              <Media src="/photos/about-facade.jpg" alt="" fill position="50% 40%" sizes="40vw" />
            </div>
          </Reveal>
        </div>

        <ol className="border-b border-line/15 lg:col-span-6 lg:col-start-7">
          {advantages.map((a, i) => (
            <Reveal
              as="li"
              key={a.n}
              delay={i * 0.06}
              className="group relative grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-5 border-t border-line/15 py-9 md:grid-cols-[5.5rem_minmax(0,1fr)] md:py-12"
            >
              {/* The brass segment on the rule draws out on hover. */}
              <span
                aria-hidden="true"
                className="absolute -top-px left-0 h-px w-12 bg-accent transition-[width] duration-700 ease-premium group-hover:w-full"
              />
              <span aria-hidden="true" className="font-display text-display-md italic leading-none tabular text-accent">
                {a.n}
              </span>
              <div>
                <h3 className="font-display text-display-sm font-medium text-balance text-ink">{typo(a.title[locale])}</h3>
                <p className="mt-4 max-w-[48ch] text-pretty text-base leading-relaxed text-muted md:text-[1.0625rem]">
                  {setReason(a.text[locale])}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/** typo(), then the last short word is tied to the one before it, so a reason
 *  never ends on a lone word. */
function setReason(text: string) {
  return typo(text).replace(/ ([^ ]{1,12})$/u, `${NBSP}$1`);
}
