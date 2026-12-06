import type { Metadata } from 'next';
import Link from 'next/link';
import { isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { buildMetadata } from '@/lib/seo';
import { routes } from '@/i18n/routing';
import { NBSP, splitWords, typesetName, typo } from '@/lib/text';
import { approach, companyStory, qualityGroups } from '@/content/company';
import { getDistricts, projects } from '@/content/projects';
import { PageHero } from '@/components/shared/PageHero';
import { CtaBand } from '@/components/shared/CtaBand';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { FeatureIcon } from '@/components/ui/FeatureIcon';
import { Media } from '@/components/ui/Media';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Button } from '@/components/ui/Button';

/** Render of Botanic Star 2, block 1 (see docs/IMAGE-CREDITS.md). */
const COMPANY_IMAGE = '/photos/projects/company/about.jpg';

const pad = (n: number) => String(n).padStart(2, '0');

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const params = await props.params;
  const locale = (isLocale(params.locale) ? params.locale : 'ru') as Locale;
  const dict = getDictionary(locale);
  return buildMetadata({
    locale,
    routeKey: 'company',
    title: dict.companyPage.eyebrow,
    description: companyStory[0][locale],
  });
}

/**
 * Company page — the detailed material that left the homepage. Dark and
 * light grounds alternate so the page never reads as one dark sheet:
 *
 *   PageHero        (canvas)  title, the one-paragraph description
 *   About           (light)   heading | the story + key facts, then a wide render
 *   Approach        (canvas)  heading, lead, services link | 4 numbered rules
 *   Quality         (light)   heading, lead | two groups of engineering solutions
 *   Projects        (canvas)  the completed projects, small cards
 *   CtaBand         (band)    sales phone and the contacts button
 *
 * Every number is derived from src/content/projects.ts; no placeholder
 * stats (years on the market, apartments built) are shown.
 */
export default async function CompanyPage(props: { params: Promise<{ locale: string }> }) {
  const params = await props.params;
  const locale = (isLocale(params.locale) ? params.locale : 'ru') as Locale;
  const dict = getDictionary(locale);
  const t = dict.companyPage;

  const completed = projects.filter((p) => p.status === 'completed');
  const construction = projects.filter((p) => p.status === 'construction');
  // The project the photograph belongs to, so the caption can name it.
  const pictured = projects.find((p) => p.gallery.includes(COMPANY_IMAGE) || p.cover === COMPANY_IMAGE);
  // The separator stays at the end of a line if the districts wrap.
  const facts = [
    { label: t.factsCompleted, value: String(completed.length) },
    { label: t.factsConstruction, value: String(construction.length) },
    {
      label: t.factsDistricts,
      value: getDistricts()
        .map((d) => d[locale])
        .join(`${NBSP}· `),
    },
  ];

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} subtitle={companyStory[0][locale]} />

      {/* ── About: the story and the key facts ───────────────────────── */}
      <Section tone="light" aria-labelledby="company-about">
        <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-gutter">
          <SplitHead id="company-about" title={t.historyTitle} />

          <div className="grid gap-y-10 md:grid-cols-2 md:gap-x-gutter lg:col-span-8">
            <Reveal className="space-y-5">
              {companyStory.slice(1).map((p, i) => (
                <p key={i} className="text-pretty text-lead text-ink">
                  {typo(p[locale])}
                </p>
              ))}
            </Reveal>
            <Reveal delay={0.08}>
              <dl className="border-b border-line/15">
                {facts.map((f) => (
                  <div key={f.label} className="flex items-baseline justify-between gap-6 border-t border-line/15 py-4">
                    <dt className="label text-muted">{f.label}</dt>
                    <dd className="text-right font-display text-display-sm font-normal tabular text-balance text-ink">
                      {f.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        {/* A wide render: the frame opens from its lower edge. */}
        <figure className="mt-section-sm">
          <Reveal variant="mask" className="relative aspect-[4/3] md:aspect-[16/9] lg:aspect-[2/1]">
            {/* The 16:9 render is cropped into a 4:3 frame on phones, so
                `sizes` asks for the width the crop needs (≈1.33×). */}
            <Media
              src={COMPANY_IMAGE}
              alt={pictured ? pictured.name[locale] : t.title}
              fill
              position="50% 30%"
              sizes="(max-width: 767px) 135vw, (max-width: 1680px) 100vw, 1680px"
              caption={dict.design.render}
            />
          </Reveal>
          {pictured && (
            <figcaption className="label mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-muted">
              <span>{dict.design.onImage}:</span>
              <Link
                href={routes.project(locale, pictured.slug)}
                className="link-rule relative pb-1 text-ink after:absolute after:-inset-y-3 after:inset-x-0 after:content-['']"
              >
                {pictured.name[locale]}
              </Link>
            </figcaption>
          )}
        </figure>
      </Section>

      {/* ── Approach ─────────────────────────────────────────────────── */}
      <Section aria-labelledby="company-approach">
        <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-gutter">
          <SplitHead
            id="company-approach"
            title={t.approachTitle}
            lead={t.approachLead}
            action={
              <Button href={routes.services(locale)} variant="ghost" arrow>
                {t.servicesLink}
              </Button>
            }
          />

          <ol className="grid gap-x-gutter gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {approach.map((item, i) => (
              <Reveal as="li" key={i} delay={(i % 2) * 0.06} className="border-t border-line/15 pt-5">
                <span className="font-display text-[1.25rem] italic leading-none tabular text-accent">{pad(i + 1)}</span>
                <h3 className="mt-4 font-display text-display-sm font-normal text-balance text-ink">
                  {typo(item.title[locale])}
                </h3>
                <p className="mt-2 max-w-[38ch] text-pretty text-base leading-relaxed text-muted">
                  {typo(item.text[locale])}
                </p>
              </Reveal>
            ))}
          </ol>
          {/* Below lg the link follows the list instead of preceding it. */}
          <div className="-mt-2 lg:hidden">
            <Button href={routes.services(locale)} variant="ghost" arrow>
              {t.servicesLink}
            </Button>
          </div>
        </div>
      </Section>

      {/* ── Quality and engineering ──────────────────────────────────── */}
      <Section tone="light" aria-labelledby="company-quality">
        <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-gutter">
          <SplitHead id="company-quality" title={t.qualityTitle} lead={t.qualityLead} />

          <div className="grid gap-x-gutter gap-y-10 md:grid-cols-2 lg:col-span-8">
            {qualityGroups.map((g, gi) => (
              <Reveal key={gi} delay={gi * 0.06}>
                <h3 className="text-base font-medium text-ink">{typo(g.title[locale])}</h3>
                <ul className="mt-4 border-b border-line/15">
                  {g.items.map((it) => (
                    <li key={it.icon} className="flex items-center gap-4 border-t border-line/15 py-3.5">
                      <FeatureIcon name={it.icon} strokeWidth={1.25} className="h-5 w-5 shrink-0 text-accent" />
                      <span className="text-pretty text-base leading-snug text-ink">{typo(it.label[locale])}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Completed projects ───────────────────────────────────────── */}
      <Section aria-labelledby="company-projects">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-gutter">
          <Reveal stagger>
            <h2 id="company-projects" className="font-display text-display-md font-normal text-balance text-ink">
              {splitWords(t.projectsTitle)}
            </h2>
          </Reveal>
          <Reveal delay={0.06} className="shrink-0">
            <Button href={routes.projects(locale)} variant="ghost" arrow>
              {dict.common.viewAllProjects}
            </Button>
          </Reveal>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-x-gutter gap-y-8 md:mt-12 md:gap-y-10 lg:grid-cols-4">
          {completed.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={(i % 4) * 0.06}>
              <Link href={routes.project(locale, p.slug)} className="group block">
                <div className="zoom-media relative aspect-[4/3] overflow-hidden bg-canvas-alt">
                  <Media
                    src={p.cover}
                    alt={p.name[locale]}
                    fill
                    position={p.coverPosition ?? '50% 50%'}
                    // A 2.16:1 cover in a 4:3 frame draws ≈1.6× the frame width.
                    sizes="(min-width: 1024px) 40vw, 80vw"
                    caption={p.coverKind === 'render' ? dict.design.render : undefined}
                  />
                </div>
                <h3 className="mt-4 text-lead text-ink">
                  <span className="link-line">{typesetName(p.name[locale])}</span>
                </h3>
                <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
                  <StatusBadge status={p.status} label={dict.common.status[p.status]} />
                  <span aria-hidden="true">·</span>
                  <span className="label">{p.district[locale]}</span>
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>

      <CtaBand locale={locale} dict={dict} title={t.contactTitle} subtitle={t.contactSubtitle} />
    </>
  );
}

/**
 * The left column of a split section (4 of 12 from lg): an h2, an optional
 * one-line lead and an optional action (lg+; the caller places it after the
 * content below lg). Below lg it sits over the content.
 */
function SplitHead({
  id,
  title,
  lead,
  action,
}: {
  id: string;
  title: string;
  lead?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="lg:col-span-4">
      <Reveal stagger>
        <h2 id={id} className="font-display text-display-md font-normal text-balance text-ink">
          {splitWords(title)}
        </h2>
      </Reveal>
      {lead && (
        <Reveal delay={0.06}>
          <p className="mt-4 max-w-[36ch] text-pretty text-base leading-relaxed text-muted">{typo(lead)}</p>
        </Reveal>
      )}
      {/* lg+ only: below lg the page repeats the action after the content. */}
      {action && (
        <Reveal delay={0.1} className="mt-6 hidden lg:block">
          {action}
        </Reveal>
      )}
    </div>
  );
}
