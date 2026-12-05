import { getTranslations } from 'next-intl/server';
import { site, telegramUrl } from '@/lib/site';
import { localeUrl } from '@/lib/seo';

export async function JsonLd({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'meta' });
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${site.url}/#organization`,
        name: site.name,
        legalName: site.legalName,
        alternateName: 'SFX Coding Studio',
        url: site.url,
        logo: `${site.url}/icon.svg`,
        image: `${site.url}/${locale}/opengraph-image`,
        description: t('description'),
        email: site.email,
        telephone: site.phoneDisplay.replace(/\s/g, ''),
        foundingDate: String(site.foundingYear),
        address: {
          '@type': 'PostalAddress',
          addressLocality: site.address.city,
          addressCountry: site.address.countryCode,
        },
        areaServed: ['EU', 'US', 'CIS'],
        knowsAbout: [
          'Web development',
          'Mobile app development',
          'Telegram bots',
          'Telegram Mini Apps',
          'UI/UX design',
          'Next.js',
          'React',
          'Vue',
          'Node.js',
          'Python',
        ],
        sameAs: [telegramUrl, ...Object.values(site.socials)],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          email: site.email,
          availableLanguage: ['English', 'Russian', 'Romanian'],
        },
        // No aggregateRating: Google ignores self-published ratings for an
        // Organization and may treat them as spammy markup.
      },
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: localeUrl(locale),
        name: site.name,
        inLanguage: locale,
        publisher: { '@id': `${site.url}/#organization` },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
