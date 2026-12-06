import type { Metadata } from 'next';
import Link from 'next/link';
import { isLocale, type Locale } from '@/i18n/config';
import { getDictionary, type Dictionary } from '@/i18n/dictionaries';
import { buildMetadata } from '@/lib/seo';
import { routes } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import { splitWords, typo } from '@/lib/text';
import { BUILD_SERVICES, purchaseSteps, services } from '@/content/services';
import { getProject } from '@/content/projects';
import type { Project, Service } from '@/content/types';
import { PageHero } from '@/components/shared/PageHero';
import { CtaBand } from '@/components/shared/CtaBand';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Media } from '@/components/ui/Media';
import { Button } from '@/components/ui/Button';

const pad = (n: number) => String(n).padStart(2, '0');

/** Wide render for the full-bleed band under the hero (2000×924). */
const WIDE_SLUG = 'botanic-star-2-block-1';
/** Upright render beside the buyer services (1000×1161). */
const UPRIGHT_SLUG = 'eco-house';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const params = await props.params;
  const locale = (isLocale(params.locale) ? params.locale : 'ru') as Locale;
  const dict = getDictionary(locale);
  return buildMetadata({
    locale,
    routeKey: 'services',
    title: dict.servicesPage.eyebrow,
    description: dict.servicesPage.subtitle,
  });
}

/**
 * Services as a numbered schedule, in two groups on alternating grounds:
 *
 *   PageHero                       (canvas)
 *   wide render, full bleed        (canvas) + "На изображении: …"
 *   Строительство 01–05            (light)  heading | rows: title + summary | points
 *   Покупателям 06–07              (canvas) heading, rows | upright render
 *   Как проходит покупка           (light)  six numbered steps
 *   CtaBand                        (band)   phone + contacts button
 *
 * The steps take their own light section so the page does not close on one
 * long dark run (buyers + band + footer).
 */
export default async function ServicesPage(props: { params: Promise<{ locale: string }> }) {
  const params = await props.params;
  const locale = (isLocale(params.locale) ? params.locale : 'ru') as Locale;
  const dict = getDictionary(locale);
  const t = dict.servicesPage;
  const wide = getProject(WIDE_SLUG);
  const upright = getProject(UPRIGHT_SLUG);

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle}>
        {/* On phones the label may wrap (RO «Contactați departamentul de
            vânzări» is wider than a 360px column): the button grows in height
            instead of pushing the hero column past the gutter. */}
        <Button
          href={routes.contacts(locale)}
          variant="primary"
          arrow
          className="max-w-full max-sm:h-auto max-sm:min-h-12 max-sm:whitespace-normal max-sm:py-3 max-sm:text-left max-sm:text-balance"
        >
          {dict.common.contactSales}
        </Button>
      </PageHero>

      {/* ── Full-bleed render: the frame opens from its lower edge ────── */}
      {wide && (
        <Section spacing="none" bleed className="pb-section-sm">
          <figure>
            <Reveal variant="mask" className="relative aspect-[4/3] md:aspect-[16/9] lg:aspect-[21/9]">
              {/* The 2.16:1 render is cropped into taller frames below lg, so
                  `sizes` asks for the width the crop really needs. */}
              <Media
                src={wide.hero ?? wide.cover}
                alt={wide.name[locale]}
                fill
                position="60% 30%"
                sizes="(max-width: 767px) 162vw, (max-width: 1023px) 122vw, 100vw"
                caption={wide.coverKind === 'render' ? dict.design.render : undefined}
              />
            </Reveal>
            <Container>
              <OnImage project={wide} locale={locale} dict={dict} className="mt-4" />
            </Container>
          </figure>
        </Section>
      )}

      {/* ── Building work ────────────────────────────────────────────── */}
      <Section tone="light" aria-labelledby="services-build">
        <GroupHead id="services-build" title={t.buildTitle} lead={t.buildLead} />
        <ServiceRows items={services.slice(0, BUILD_SERVICES)} offset={0} locale={locale} />
      </Section>

      {/* ── For buyers ───────────────────────────────────────────────── */}
      <Section aria-labelledby="services-buyers">
        <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-gutter">
          <div className="lg:col-span-7">
            <GroupHead id="services-buyers" title={t.buyersTitle} lead={t.buyersLead} />
            <ServiceRows items={services.slice(BUILD_SERVICES)} offset={BUILD_SERVICES} locale={locale} compact />
          </div>

          {upright && (
            <figure className="lg:col-span-4 lg:col-start-9">
              <Reveal variant="mask" className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5]">
                <Media
                  src={upright.cover}
                  alt={upright.name[locale]}
                  fill
                  position={upright.coverPosition ?? '50% 40%'}
                  sizes="(max-width: 1023px) 100vw, 34vw"
                  caption={upright.coverKind === 'render' ? dict.design.render : undefined}
                />
              </Reveal>
              <OnImage project={upright} locale={locale} dict={dict} className="mt-4" />
            </figure>
          )}
        </div>
      </Section>

      {/* ── The buyer's path ─────────────────────────────────────────── */}
      <Section tone="light" aria-labelledby="services-steps">
        <Reveal stagger>
          <h2 id="services-steps" className="font-display text-display-md font-normal text-balance text-ink">
            {splitWords(t.stepsTitle)}
          </h2>
        </Reveal>
        <ol className="mt-8 grid gap-x-gutter sm:grid-cols-2 md:mt-10 lg:grid-cols-3">
          {purchaseSteps.map((s, i) => (
            <Reveal
              as="li"
              key={i}
              delay={(i % 3) * 0.05}
              className="grid grid-cols-[2.25rem_minmax(0,1fr)] items-baseline gap-x-3 border-t border-line/15 py-5"
            >
              <span className="font-display text-[1.125rem] italic leading-none tabular text-accent">{pad(i + 1)}</span>
              <div>
                <h3 className="text-base font-medium text-ink">{typo(s.title[locale])}</h3>
                <p className="mt-1 text-pretty text-base leading-relaxed text-muted">{typo(s.text[locale])}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      <CtaBand locale={locale} dict={dict} title={t.ctaTitle} subtitle={t.ctaSubtitle} />
    </>
  );
}

/** A group's h2 and its one-line lead, over the rows. */
function GroupHead({ id, title, lead }: { id: string; title: string; lead: string }) {
  return (
    <div className="mb-8 flex flex-col gap-3 md:mb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-gutter">
      <Reveal stagger>
        <h2 id={id} className="font-display text-display-md font-normal text-balance text-ink">
          {splitWords(title)}
        </h2>
      </Reveal>
      <Reveal delay={0.06}>
        <p className="max-w-[44ch] text-pretty text-base leading-relaxed text-muted lg:text-right">{typo(lead)}</p>
      </Reveal>
    </div>
  );
}

/**
 * One group of schedule rows on hairlines: index, title with its summary,
 * then the points. `compact` — the narrower buyer column: the points drop
 * under the summary instead of taking their own column.
 */
function ServiceRows({
  items,
  offset,
  locale,
  compact = false,
}: {
  items: Service[];
  offset: number;
  locale: Locale;
  compact?: boolean;
}) {
  return (
    <ol start={offset + 1} className="border-b border-line/15">
      {items.map((s, i) => (
        <Reveal as="li" key={s.slug} delay={(i % 2) * 0.05} className="border-t border-line/15">
          <div
            className={cn(
              'grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 gap-y-4 py-7 md:py-9',
              !compact && 'md:grid-cols-12 md:gap-x-gutter',
            )}
          >
            <span className={cn('pt-1.5 font-display text-[1.375rem] italic leading-none tabular text-accent', !compact && 'md:col-span-1')}>
              {pad(offset + i + 1)}
            </span>
            <div className={cn(!compact && 'md:col-span-6 lg:col-span-5')}>
              <h3 className="font-display text-display-sm font-normal text-balance text-ink">{typo(s.title[locale])}</h3>
              <p className="mt-2 max-w-[48ch] text-pretty text-base leading-relaxed text-muted">{typo(s.summary[locale])}</p>
            </div>
            {s.points.length > 0 && (
              <ul
                className={cn(
                  'col-start-2 space-y-2',
                  !compact && 'md:col-span-5 md:col-start-8 md:pt-1.5 lg:col-span-5 lg:col-start-8',
                )}
              >
                {s.points.map((pt, j) => (
                  <li key={j} className="flex gap-3 text-base leading-snug text-ink">
                    <span aria-hidden="true" className="mt-[0.6em] h-px w-3 shrink-0 bg-accent" />
                    {typo(pt[locale])}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

/**
 * "На изображении: <project>" under a photograph. The link's tap area is an
 * ::after, so the line keeps its label height.
 */
function OnImage({
  project,
  locale,
  dict,
  className,
}: {
  project: Project;
  locale: Locale;
  dict: Dictionary;
  className?: string;
}) {
  return (
    <figcaption className={cn('label flex flex-wrap items-baseline gap-x-3 gap-y-1 text-muted', className)}>
      <span>{dict.design.onImage}:</span>
      <Link
        href={routes.project(locale, project.slug)}
        className="link-rule relative pb-1 text-ink after:absolute after:-inset-y-3 after:inset-x-0 after:content-['']"
      >
        {project.name[locale]}
      </Link>
    </figcaption>
  );
}
