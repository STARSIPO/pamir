import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'ru'],
  defaultLocale: 'en',
  // English lives at `/`, Russian at `/ru`.
  localePrefix: 'as-needed',
  // hreflang alternates are rendered in <head> (see src/lib/seo.ts)
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
