import { getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { cases, getCase } from '@/data/cases';
import { t as tr } from '@/data/types';
import { OG_SIZE, ogCard } from '@/lib/og';

export const alt = 'SFX Studio — case study';
export const size = OG_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => cases.map((c) => ({ locale, slug: c.slug })));
}

/** A share card per case, with its own colour, title and key results. */
export default async function CaseOpengraphImage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const item = getCase(slug);
  const t = await getTranslations({ locale, namespace: 'case' });
  if (!item) return ogCard({ title: 'SFX Studio' });
  return ogCard({
    hue: item.hue,
    badge: t('ogBadge'),
    eyebrow: `${item.client} · ${tr(item.industry, locale)}`,
    title: tr(item.title, locale),
    metrics: item.metrics.slice(0, 3).map((m) => ({ value: m.value, label: tr(m.label, locale) })),
  });
}
