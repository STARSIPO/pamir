import type { Metadata } from 'next';
import { locales, localeHtmlLang, type Locale } from '@/i18n/config';
import { alternates, type RouteKey } from '@/i18n/routing';
import { companyLegalName } from '@/content/site';

/** Open Graph locale code: 'ru-MD' → 'ru_MD' (same format as the root layout). */
const ogLocale = (l: Locale) => localeHtmlLang[l].replace('-', '_');

/**
 * Build per-page metadata with canonical + hreflang alternates.
 *
 * A page-level `openGraph` replaces the layout's object entirely (no deep
 * merge), so site_name and locale are repeated here to keep them on every page.
 */
export function buildMetadata({
  locale,
  routeKey,
  slug,
  title,
  description,
}: {
  locale: Locale;
  routeKey?: RouteKey;
  slug?: string;
  title: string;
  description?: string;
}): Metadata {
  const alt = alternates(routeKey, slug);
  const canonical = alt[locale];
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: { 'ru-MD': alt.ru, 'ro-MD': alt.ro, 'x-default': alt.ru },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: 'website',
      siteName: companyLegalName,
      locale: ogLocale(locale),
      alternateLocale: locales.filter((l) => l !== locale).map(ogLocale),
    },
  };
}
