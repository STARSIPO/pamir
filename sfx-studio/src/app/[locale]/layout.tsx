import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { site } from '@/lib/site';
import { alternates } from '@/lib/seo';
import { SiteShell } from '@/components/layout/SiteShell';
import '../globals.css';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Any other first segment (e.g. /missing.png) is an unknown URL → app/global-not-found.tsx
export const dynamicParams = false;

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  colorScheme: 'dark',
};

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    metadataBase: new URL(site.url),
    title: { default: t('title'), template: t('titleTemplate') },
    description: t('description'),
    applicationName: site.name,
    authors: [{ name: site.legalName }],
    keywords: [
      'web development studio',
      'mobile app development',
      'Telegram bot development',
      'Telegram Mini App',
      'Next.js agency',
      'software development Moldova',
      'разработка сайтов',
      'разработка мобильных приложений',
      'разработка Telegram-ботов',
      'Кишинёв',
    ],
    alternates: alternates(locale, '/'),
    openGraph: {
      type: 'website',
      siteName: site.name,
      title: t('title'),
      description: t('description'),
      locale: locale === 'ru' ? 'ru_RU' : 'en_US',
      alternateLocale: locale === 'ru' ? ['en_US'] : ['ru_RU'],
    },
    twitter: { card: 'summary_large_image', title: t('title'), description: t('description') },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return <SiteShell locale={locale}>{children}</SiteShell>;
}
