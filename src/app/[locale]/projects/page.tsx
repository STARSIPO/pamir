import type { Metadata } from 'next';
import { isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { buildMetadata } from '@/lib/seo';
import { projects } from '@/content/projects';
import { PageHero } from '@/components/shared/PageHero';
import { Section } from '@/components/ui/Section';
import { ProjectsExplorer } from '@/components/projects/ProjectsExplorer';
import { confirmedAvailability } from '@/components/projects/availability';
import { CtaBand } from '@/components/shared/CtaBand';

export async function generateMetadata(
  props: {
    params: Promise<{ locale: string }>;
  }
): Promise<Metadata> {
  const params = await props.params;
  const locale = (isLocale(params.locale) ? params.locale : 'ru') as Locale;
  const dict = getDictionary(locale);
  return buildMetadata({
    locale,
    routeKey: 'projects',
    // Brandless: the layout's title template adds «— Pamir Construct», and
    // projectsPage.title (the h1) already names the company.
    title: dict.projectsPage.metaTitle,
    description: dict.projectsPage.subtitle,
  });
}

/**
 * Project catalogue, three grounds: the typographic opening on the dark
 * green, the portfolio itself — status tabs over one even column of framed
 * project rows — on the light ground, and the closing CTA on the band, which
 * runs straight into the band footer.
 *
 * Stock figures reach a row only from a real (non-demo) inventory; see
 * confirmedAvailability(). They are computed here, on the server, so the
 * inventory never ships in the catalogue's client bundle.
 */
export default async function ProjectsPage(props: { params: Promise<{ locale: string }> }) {
  const params = await props.params;
  const locale = (isLocale(params.locale) ? params.locale : 'ru') as Locale;
  const dict = getDictionary(locale);
  const availability = confirmedAvailability();

  return (
    <>
      <PageHero
        eyebrow={dict.projectsPage.eyebrow}
        title={dict.projectsPage.title}
        subtitle={dict.projectsPage.subtitle}
      />
      <Section tone="light" spacing="sm">
        {/* Keeps the outline h1 → h2 → h3 (card names) without a visible heading. */}
        <h2 className="sr-only">{dict.common.viewAllProjects}</h2>
        <ProjectsExplorer projects={projects} locale={locale} dict={dict} showFilters availability={availability} />
      </Section>
      <CtaBand locale={locale} dict={dict} title={dict.projectDetail.ctaTitle} subtitle={dict.projectDetail.ctaSubtitle} />
    </>
  );
}
