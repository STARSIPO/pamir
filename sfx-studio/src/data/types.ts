import type { Locale } from '@/i18n/routing';

/** A string translated into every locale of the site. */
export type L10n = Record<Locale, string>;

export function t(value: L10n, locale: string): string {
  return value[locale as Locale] ?? value.en;
}
