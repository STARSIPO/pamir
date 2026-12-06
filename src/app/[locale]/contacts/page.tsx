import type { Metadata } from 'next';
import { isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { buildMetadata } from '@/lib/seo';
import { contact, social } from '@/content/site';
import { PageHero } from '@/components/shared/PageHero';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { Arrow, Button } from '@/components/ui/Button';
import { ContactInfo, mapLinks } from '@/components/shared/ContactInfo';
import { LeadForm } from '@/components/forms/LeadForm';
import { splitWords, typo } from '@/lib/text';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const params = await props.params;
  const locale = (isLocale(params.locale) ? params.locale : 'ru') as Locale;
  const dict = getDictionary(locale);
  // The H1 already names the company and the root template appends it again,
  // so the document title takes the section name: "Контакты — Pamir Construct".
  return buildMetadata({ locale, routeKey: 'contacts', title: dict.contactsPage.eyebrow, description: dict.contactsPage.subtitle });
}

/**
 * Contacts.
 *
 *   PageHero                                                   (canvas)
 *   ┌ contact rows: phones (sales first), office + route, ┐  ┌ write to us ─────┐
 *   │ hours, email; social row; what happens next (lg+)   │  │ light panel:     │ (canvas)
 *   └─────────────────────────────────────────────────────┘  │ title, lead, form│
 *                                                            └──────────────────┘
 *   Офис на карте: address, route link, the map            (light)
 *
 * No CtaBand: the footer (band) follows directly.
 */
export default async function ContactsPage(props: { params: Promise<{ locale: string }> }) {
  const params = await props.params;
  const locale = (isLocale(params.locale) ? params.locale : 'ru') as Locale;
  const dict = getDictionary(locale);
  const t = dict.contactsPage;
  const next = dict.design.fill.contacts;

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

      <Section spacing="none" className="pb-section">
        <div className="grid gap-y-14 lg:grid-cols-12 lg:gap-x-gutter">
          {/* Contact rows — the map has its own light band below. */}
          <Reveal className="lg:col-span-6">
            <ContactInfo locale={locale} dict={dict} withMap={false} />
            {social.length > 0 && (
              <div className="grid gap-x-gutter gap-y-2 border-b border-line/15 py-6 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] sm:items-baseline md:py-7">
                <p className="label text-muted">{t.social}</p>
                <ul className="flex flex-wrap gap-x-8 gap-y-2">
                  {social.map((s) => (
                    <li key={s.name}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-11 items-center gap-3 text-lead text-ink"
                      >
                        <span className="link-rule pb-1">{s.name}</span>
                        <Arrow />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {/* What happens after a request — from lg, where the rows column
                is shorter than the form panel beside it. On phones the form
                follows the rows directly. */}
            <div className="mt-10 hidden lg:block">
              <p className="kicker text-muted">{next.nextTitle}</p>
              <ol className="mt-4 border-b border-line/15">
                {next.next.map((line, i) => (
                  <li key={i} className="flex items-baseline gap-4 border-t border-line/15 py-3.5">
                    <span className="w-7 shrink-0 font-display text-[1.125rem] italic leading-none tabular text-accent">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-pretty text-base leading-relaxed text-ink">{typo(line)}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          {/* Write to us — a light panel on the dark ground: the form reads
              dark-on-light and stands out as the page's one form. */}
          <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
            <div className="surface-light bg-canvas px-5 py-8 text-ink sm:px-8 sm:py-10 lg:px-10 lg:py-12">
              <Reveal stagger>
                <h2 className="font-display text-display-md font-normal text-balance text-ink">
                  {splitWords(t.formTitle)}
                </h2>
              </Reveal>
              <p className="mt-3 max-w-md text-pretty text-base leading-relaxed text-muted">{typo(t.formLead)}</p>
              <div className="mt-8">
                <LeadForm locale={locale} dict={dict} variant="contact" tone="dark" />
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ── The office on the map (light ground: the map is greyed, not
          inverted, here) ─────────────────────────────────────────────── */}
      <Section tone="light" spacing="sm" aria-labelledby="contacts-map">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-gutter">
          <div>
            <h2 id="contacts-map" className="font-display text-display-sm font-normal text-ink">
              {t.mapTitle}
            </h2>
            {/* Already tied with no-break spaces in content: no typo(). */}
            <p className="mt-2 text-pretty text-base leading-relaxed text-muted">{contact.address[locale]}</p>
          </div>
          <Button href={mapLinks.route} variant="ghost" arrow className="self-start md:self-auto">
            {dict.contactBlock.routeCta}
          </Button>
        </div>
        <Reveal className="relative mt-6 aspect-[4/3] overflow-hidden bg-canvas-alt md:aspect-[16/9] lg:aspect-[21/8]">
          {/* hl: the map's own controls follow the page language, not the
              visitor's browser. */}
          <iframe
            title={contact.address[locale]}
            src={`${mapLinks.embed}&hl=${locale}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="map-treat absolute inset-0 h-full w-full"
          />
        </Reveal>
      </Section>
    </>
  );
}
