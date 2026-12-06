import type { Metadata } from 'next';
import { isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { buildMetadata } from '@/lib/seo';
import { routes } from '@/i18n/routing';
import { telHref } from '@/lib/utils';
import { LEADS_OFFLINE } from '@/lib/validation';
import { splitWords, typo } from '@/lib/text';
import { contact } from '@/content/site';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const params = await props.params;
  const locale = (isLocale(params.locale) ? params.locale : 'ru') as Locale;
  const dict = getDictionary(locale);
  return {
    ...buildMetadata({ locale, routeKey: 'thankyou', title: LEADS_OFFLINE ? dict.thankYou.offlineTitle : dict.thankYou.title }),
    robots: { index: false, follow: false },
  };
}

/**
 * Thank-you page after a lead form (Node build: the form opens it only once
 * /api/lead has accepted the request). A short title, one line on what
 * happens next, the way on, and the sales number.
 *
 * The static export cannot receive requests and its form never navigates
 * here; if the address is opened anyway, the page says that no request was
 * received and gives the number to call — it never confirms one.
 */
export default async function ThankYouPage(props: { params: Promise<{ locale: string }> }) {
  const params = await props.params;
  const locale = (isLocale(params.locale) ? params.locale : 'ru') as Locale;
  const dict = getDictionary(locale);
  const t = dict.thankYou;
  const sales = contact.phones.find((p) => p.number === contact.primaryPhone) ?? contact.phones[0];

  return (
    <section className="surface-light flex min-h-[64svh] flex-col bg-canvas text-ink">
      <Container className="flex flex-1 flex-col justify-center py-section-sm">
        <div className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-gutter">
          {/* A brass ring with a check: the request went through. Offline,
              the ring stays empty (nothing was sent). Decorative only. */}
          <Reveal className="lg:col-span-12">
            <svg viewBox="0 0 56 56" aria-hidden="true" className="h-14 w-14 text-accent md:h-16 md:w-16">
              <circle cx="28" cy="28" r="27" fill="none" stroke="currentColor" strokeWidth="1" />
              {!LEADS_OFFLINE && (
                <path d="M18 28.5l6.5 6.5L38.5 21" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
              )}
            </svg>
          </Reveal>
          <Reveal stagger className="lg:col-span-8">
            <h1 className="max-w-[20ch] font-display text-display-lg font-normal text-balance">
              {splitWords(LEADS_OFFLINE ? t.offlineTitle : t.title)}
            </h1>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-8">
            <p className="max-w-xl text-pretty text-base leading-relaxed text-muted md:text-[1.0625rem]">
              {typo(LEADS_OFFLINE ? t.offlineSubtitle : t.subtitle)}
            </p>
          </Reveal>
        </div>

        <Reveal
          delay={0.14}
          className="mt-12 flex flex-col gap-8 border-t border-line/15 pt-8 md:mt-14 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
            <Button href={routes.projects(locale)} variant="primary" size="lg" arrow>
              {t.viewProjects}
            </Button>
            <Button href={routes.home(locale)} variant="ghost">
              {t.backHome}
            </Button>
          </div>
          <p className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-5">
            <span className="label shrink-0 whitespace-nowrap text-muted">{sales.label[locale]}</span>
            <a
              href={telHref(sales.number)}
              className="group inline-flex min-h-11 items-center self-start whitespace-nowrap text-lead tabular text-ink sm:self-auto"
            >
              <span className="link-line">{sales.number}</span>
            </a>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
