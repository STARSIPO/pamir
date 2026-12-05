import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { cases } from '@/data/cases';
import { localeUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths: { path: string; priority: number }[] = [
    { path: '/', priority: 1 },
    ...cases.map((c) => ({ path: `/work/${c.slug}`, priority: 0.8 })),
    { path: '/privacy', priority: 0.2 },
  ];
  const lastModified = new Date();
  return paths.flatMap(({ path, priority }) =>
    routing.locales.map((locale) => ({
      url: localeUrl(locale, path),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, localeUrl(l, path)])),
      },
    })),
  );
}
