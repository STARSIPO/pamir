import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { contact } from '@/content/site';
import { routes } from '@/i18n/routing';
import { telHref } from '@/lib/utils';
import { splitWords, typo } from '@/lib/text';

/**
 * Closing conversion block for inner pages, on the deepest green band. It
 * sits directly above the footer (also band), so the two read as one dark
 * plane divided by a hairline.
 *
 *   Связаться
 *   Подберём квартиру                     Отдел продаж
 *   под ваши задачи                       +373 76 007 007   (tap to call)
 *   Short subtitle.                       [ Получить консультацию → ]
 */
export function CtaBand({
  locale,
  dict,
  title,
  subtitle,
}: {
  locale: Locale;
  dict: Dictionary;
  title: string;
  subtitle?: string;
}) {
  const sales = contact.phones.find((p) => p.number === contact.primaryPhone) ?? contact.phones[0];
  return (
    <Section tone="band" className="overflow-hidden">
      {/* A low brass glow behind the number: depth without a picture. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1/2 right-[-15%] h-[120%] w-[60%] rounded-full bg-accent/[0.08] blur-3xl"
      />
      <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-gutter">
        <div className="lg:col-span-7">
          <Reveal className="flex items-center gap-3 text-band-muted">
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
            <span className="kicker">{dict.design.contactEyebrow}</span>
          </Reveal>
          <Reveal stagger className="mt-6 md:mt-8">
            <h2 className="max-w-[20ch] font-display text-display-lg font-normal text-band-fg text-balance">
              {splitWords(title)}
            </h2>
          </Reveal>
          {subtitle && (
            <Reveal delay={0.08}>
              <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-band-muted md:text-[1.0625rem]">
                {typo(subtitle)}
              </p>
            </Reveal>
          )}
        </div>
        {/* 5 columns below xl: at 1024 four columns (~300px) are narrower
            than the nowrap «Получить консультацию» button. */}
        <Reveal delay={0.12} className="flex flex-col items-start lg:col-span-5 lg:col-start-8 xl:col-span-4 xl:col-start-9">
          <p className="kicker text-band-muted">{sales.label[locale]}</p>
          {/* The primary conversion on phones: a ≥44px target, the underline
              kept on the number itself (same pattern as MobileMenu). */}
          <a
            href={telHref(sales.number)}
            className="group mt-2 inline-flex min-h-11 items-center whitespace-nowrap font-display text-display-md font-normal tabular text-band-fg"
          >
            <span className="link-line">{sales.number}</span>
          </a>
          <Button href={routes.contacts(locale)} variant="primary" size="lg" arrow className="mt-8">
            {dict.common.getConsultation}
          </Button>
        </Reveal>
      </div>
    </Section>
  );
}
