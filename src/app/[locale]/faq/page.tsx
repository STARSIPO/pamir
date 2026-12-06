import type { Metadata } from 'next';
import { isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { buildMetadata } from '@/lib/seo';
import { routes } from '@/i18n/routing';
import { telHref } from '@/lib/utils';
import { faq } from '@/content/faq';
import { contact } from '@/content/site';
import { PageHero } from '@/components/shared/PageHero';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/shared/Accordion';
import { mapLinks } from '@/components/shared/ContactInfo';
import { CtaBand } from '@/components/shared/CtaBand';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const params = await props.params;
  const locale = (isLocale(params.locale) ? params.locale : 'ru') as Locale;
  const dict = getDictionary(locale);
  return buildMetadata({ locale, routeKey: 'faq', title: dict.faqPage.title, description: dict.faqPage.subtitle });
}

/**
 * FAQ on a light ground: the questions take the wide right column; from lg a
 * small sales block (number, contacts link, office address and route) stays
 * pinned on the left while the list scrolls. Below lg that block is left
 * out — the CtaBand right under the list carries the same number.
 */
export default async function FaqPage(props: { params: Promise<{ locale: string }> }) {
  const params = await props.params;
  const locale = (isLocale(params.locale) ? params.locale : 'ru') as Locale;
  const dict = getDictionary(locale);
  const sales = contact.phones[0];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q[locale],
      acceptedAnswer: { '@type': 'Answer', text: f.a[locale] },
    })),
  };

  return (
    <>
      <PageHero eyebrow={dict.faqPage.eyebrow} title={dict.faqPage.title} subtitle={dict.faqPage.subtitle} />

      <Section tone="light">
        <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-gutter">
          <aside className="hidden lg:col-span-3 lg:block" aria-label={sales.label[locale]}>
            <Reveal className="sticky top-32 border-t border-line/15 pt-6">
              <p className="label text-muted">{sales.label[locale]}</p>
              {/* A 44px-tall hit area; the underline stays on the number. */}
              <a
                href={telHref(sales.number)}
                className="group mt-3 inline-flex min-h-11 items-center font-display text-display-sm font-normal tabular text-ink"
              >
                <span className="link-line">{sales.number}</span>
              </a>
              <div className="mt-4">
                <Button
                  href={routes.contacts(locale)}
                  variant="ghost"
                  arrow
                  className="max-w-full justify-start whitespace-normal text-left"
                >
                  {dict.common.contactUs}
                </Button>
              </div>
              {/* The office and a route to it: the standing answer to "where
                  is the sales department?". The address is already tied with
                  no-break spaces in content, so it is not run through typo(). */}
              <div className="mt-8 border-t border-line/15 pt-6">
                <p className="label text-muted">{dict.contactsPage.officeTitle}</p>
                <p className="mt-3 max-w-[30ch] text-pretty text-base leading-relaxed text-ink">
                  {contact.address[locale]}
                </p>
                <Button href={mapLinks.route} variant="ghost" arrow className="mt-2">
                  {dict.contactBlock.routeCta}
                </Button>
              </div>
            </Reveal>
          </aside>

          <Reveal className="lg:col-span-8 lg:col-start-5">
            <Accordion items={faq} locale={locale} headingLevel="h2" />
          </Reveal>
        </div>
      </Section>

      <CtaBand locale={locale} dict={dict} title={dict.faqPage.ctaTitle} subtitle={dict.faqPage.ctaSubtitle} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
