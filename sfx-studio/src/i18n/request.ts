import { getRequestConfig } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing } from './routing';

export default getRequestConfig(async (params) => {
  // An explicit locale (e.g. `getTranslations({ locale })`) wins. Reading
  // `requestLocale` reads request headers, so it is only touched when needed:
  // build-time code (static params, image metadata) has no request.
  const requested = params.locale ?? (await params.requestLocale);
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
