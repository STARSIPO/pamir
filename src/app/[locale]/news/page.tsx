import type { Metadata } from 'next';
import { isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { buildMetadata } from '@/lib/seo';
import { listNews, featuredNews } from '@/lib/news/repository';
import { toCardData } from '@/lib/news/card';
import { PageHero } from '@/components/shared/PageHero';
import { Section } from '@/components/ui/Section';
import { NewsExplorer } from '@/components/news/NewsExplorer';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const params = await props.params;
  const locale = (isLocale(params.locale) ? params.locale : 'ru') as Locale;
  const dict = getDictionary(locale);
  const meta = buildMetadata({ locale, routeKey: 'news', title: dict.news.list.title, description: dict.news.list.subtitle });
  // While every article is a demo the list stays out of the index (followed,
  // as the inventory hubs are). It indexes itself once a real one is published.
  return listNews().some((a) => !a.demo) ? meta : { ...meta, robots: { index: false, follow: true } };
}

/**
 * News: a typographic opening on the dark canvas, then the category tabs, the
 * featured story and the grid on the light surface — photographs read best
 * on it, and the page does not run as one dark sheet into the footer.
 */
export default async function NewsPage(props: { params: Promise<{ locale: string }> }) {
  const params = await props.params;
  const locale = (isLocale(params.locale) ? params.locale : 'ru') as Locale;
  const dict = getDictionary(locale);
  const n = dict.news;
  // Only the card fields, in this locale, reach the client list — not the
  // article bodies in both languages.
  const cards = listNews().map((a) => toCardData(a, locale));

  return (
    <>
      <PageHero eyebrow={n.common.section} title={n.list.heroTitle} subtitle={n.list.subtitle} />
      <Section tone="light" spacing="none" className="pb-section pt-6 md:pt-10">
        <NewsExplorer cards={cards} featuredSlug={featuredNews()?.slug} locale={locale} t={n} />
      </Section>
    </>
  );
}
