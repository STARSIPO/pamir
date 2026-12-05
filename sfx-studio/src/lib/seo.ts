import { routing, type Locale } from '@/i18n/routing';
import { site } from './site';

/** Absolute URL of `path` in `locale` (English has no prefix). */
export function localeUrl(locale: string, path = '/') {
  const clean = path === '/' ? '' : path;
  const prefix = locale === routing.defaultLocale ? '' : `/${locale}`;
  return `${site.url}${prefix}${clean}` || site.url;
}

/** canonical + hreflang alternates for a page. */
export function alternates(locale: string, path = '/') {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = localeUrl(l as Locale, path);
  languages['x-default'] = localeUrl(routing.defaultLocale, path);
  return { canonical: localeUrl(locale, path), languages };
}
