import type { Metadata, Viewport } from 'next';
import { hasLocale } from 'next-intl';
import { getLocale, getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { site } from '@/lib/site';
import { SiteShell } from '@/components/layout/SiteShell';
import { NotFoundView } from '@/components/layout/NotFoundView';
import './globals.css';

/*
 * 404 for every unknown URL, server-rendered with the full site chrome.
 * (`notFound()` inside a catch-all page would only render on the client.)
 * The locale comes from the next-intl proxy, which tags each request.
 */

async function resolveLocale() {
  const requested = await getLocale();
  return hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  colorScheme: 'dark',
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await resolveLocale();
  const t = await getTranslations({ locale, namespace: 'notFound' });
  return {
    metadataBase: new URL(site.url),
    title: `${t('title')} — ${site.name}`,
    // Next.js adds <meta name="robots" content="noindex"> to 404 responses.
  };
}

export default async function GlobalNotFound() {
  const locale = await resolveLocale();
  setRequestLocale(locale);
  return (
    <SiteShell locale={locale}>
      <NotFoundView />
    </SiteShell>
  );
}
