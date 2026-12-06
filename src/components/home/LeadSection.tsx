import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { Arrow } from '@/components/ui/Button';
import { LeadForm } from '@/components/forms/LeadForm';
import { contact } from '@/content/site';
import { telHref } from '@/lib/utils';
import { splitWords, typo } from '@/lib/text';

/**
 * Contact block — the homepage's closing section (id="contact") and the
 * last section of every project, selector and apartment page (id="lead",
 * with `projectName` preselecting the project in the form).
 *
 *   Связаться с отделом продаж              Телефон          Имя (необязательно)
 *   one line: what the manager answers      ──────────────   ──────────────────
 *                                           Проект (необязательно)
 *   Позвонить в отдел продаж →              ─────────────────────────────────────
 *   +373 76 007 007                         □ consent
 *                                           [ Перезвоните мне → ]
 *
 * Compact on purpose: a short heading, the sales number as one large tel:
 * link (the fastest way to reach a person), and a three-field form beside
 * it. On phones and tablets: heading → line → number → form.
 *
 * On the lighter dark-green plane (`alt`): it stands apart from the light
 * section before it on the homepage and from the footer band after it, so
 * the block reads as its own step rather than the top of the footer. The
 * form uses the ink tokens of that ground (tone="dark").
 *
 * `index` — an optional chapter number shown above the heading.
 * `apartment` — apartment context for the form ("Квартира №34, Блок 3, этаж 7").
 */
export function LeadSection({
  locale,
  dict,
  projectName,
  apartment,
  id = 'lead',
  index,
}: {
  locale: Locale;
  dict: Dictionary;
  projectName?: string;
  /** Apartment context ("Квартира №34, Блок 3, этаж 7") when sent from an apartment page. */
  apartment?: string;
  id?: string;
  index?: string;
}) {
  const titleId = `${id}-title`;

  return (
    <Section
      id={id}
      tone="alt"
      aria-labelledby={titleId}
      className="scroll-mt-[var(--header-h-compact)] overflow-hidden"
    >
      {/* A low brass glow behind the form: depth without a picture. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1/3 right-[-10%] h-[90%] w-[60%] rounded-full bg-accent/[0.08] blur-3xl"
      />
      {/* The chapter number sits on a hairline, like every numbered section
          before it on the homepage. */}
      {index && (
        <div className="relative mb-10 flex items-center gap-4 md:mb-14">
          <Reveal className="flex shrink-0 items-baseline gap-3 text-muted">
            <span className="font-display text-[1.25rem] italic leading-none tabular text-accent">{index}</span>
            <span className="kicker">{dict.design.home.contactEyebrow}</span>
          </Reveal>
          <span aria-hidden="true" className="rule-draw h-px flex-1 bg-line/15" />
        </div>
      )}
      <div className="relative grid gap-y-12 md:gap-y-14 lg:grid-cols-12 lg:gap-x-gutter">
        <div className="flex flex-col lg:col-span-5">
          <Reveal stagger>
            <h2 id={titleId} className="max-w-[14ch] font-display text-display-lg font-normal text-balance text-ink">
              {splitWords(dict.lead.title)}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-muted md:text-[1.0625rem]">
              {typo(dict.lead.subtitle)}
            </p>
          </Reveal>

          {/* The sales number: caption and number are one link, so the whole
              block is the tap target on a phone. */}
          <Reveal delay={0.12} className="mt-10 md:mt-14 lg:mt-auto lg:pt-14">
            <a
              href={telHref(contact.primaryPhone)}
              className="group inline-flex min-h-11 flex-col items-start gap-3 text-ink"
            >
              <span className="kicker flex items-center gap-3 text-muted transition-colors duration-300 group-hover:text-ink">
                {dict.contactBlock.call}
                <Arrow className="w-5 text-accent" />
              </span>
              <span className="font-display text-display-lg font-normal tabular whitespace-nowrap">
                <span className="link-line">{contact.primaryPhone}</span>
              </span>
            </a>
          </Reveal>
        </div>

        {/* The form on a raised plate with a hairline edge. */}
        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <div className="border border-line/10 bg-surface/60 p-6 backdrop-blur-sm sm:p-8 md:p-10 xl:p-12">
            <LeadForm locale={locale} dict={dict} variant="lead" tone="dark" projectName={projectName} apartment={apartment} />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
