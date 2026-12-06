import { getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { OG_SIZE, ogCard } from '@/lib/og';

export const alt = 'SFX Studio — we build digital products that scale';
export const size = OG_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const hero = await getTranslations({ locale, namespace: 'hero' });
  const meta = await getTranslations({ locale, namespace: 'meta' });
  return ogCard({
    title: `${hero('titleA')} ${hero('titleB')} ${hero('titleAccent')}.`,
    text: meta('ogTagline'),
  });
}
