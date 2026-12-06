'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { defaultLocale, isLocale, localeHtmlLang, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { routes } from '@/i18n/routing';
import { contact, companyLegalName } from '@/content/site';
import { cn, currentYear, telHref } from '@/lib/utils';
import { splitWords, typo } from '@/lib/text';
import { Logo } from '@/components/brand/Logo';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

/**
 * 404 in the site's language, on the light ground (between the dark header
 * and the dark footer): a "404" label on a hairline, a light display title,
 * one line of explanation, two actions.
 *
 * `standalone` — for app/not-found.tsx, which renders in the root layout only
 * (no header, no footer): the view then brings its own logo bar, <main> and a
 * closing hairline row, so an unknown URL still lands on a finished page.
 * The locale comes from the first path segment; unknown → default locale.
 */
export function NotFoundView({ standalone = false }: { standalone?: boolean }) {
  const pathname = usePathname() ?? '';
  const seg = pathname.split('/').filter(Boolean)[0];
  const locale: Locale = seg && isLocale(seg) ? seg : defaultLocale;
  const dict = getDictionary(locale);

  const body = (
    <section
      className={cn('surface-light flex flex-col bg-canvas text-ink', standalone ? 'flex-1' : 'min-h-[70svh]')}
    >
      <div className="container flex flex-1 flex-col justify-center py-section">
        {/* The code itself as the opener: a large serif-italic numeral in
            the accent on a hairline. */}
        <div className="flex items-end gap-6">
          <Reveal className="shrink-0 font-display text-[clamp(4.5rem,3rem+7vw,10rem)] italic leading-[0.8] tabular text-accent">
            404
          </Reveal>
          <span aria-hidden="true" className="rule-draw mb-[0.6em] h-px flex-1 bg-line/15" />
        </div>

        {/* Title in 7 columns, lead from column 9: one empty column keeps the
            display line and the lead apart. */}
        <div className="mt-8 grid gap-y-6 md:mt-12 lg:grid-cols-12 lg:items-end lg:gap-x-gutter">
          <Reveal stagger className="lg:col-span-7">
            <h1 className="font-display text-display-lg font-normal text-balance">{splitWords(dict.notFound.title)}</h1>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9 lg:pb-2">
            <p className="max-w-md text-pretty text-base leading-relaxed text-muted md:text-[1.0625rem]">
              {typo(dict.notFound.subtitle)}
            </p>
          </Reveal>
        </div>

        <Reveal
          delay={0.12}
          className="mt-10 flex flex-col items-start gap-4 border-t border-line/15 pt-8 sm:flex-row sm:items-center sm:gap-8 md:mt-14"
        >
          <Button href={routes.home(locale)} variant="primary" arrow>
            {dict.notFound.backHome}
          </Button>
          <Button href={routes.projects(locale)} variant="ghost" arrow>
            {dict.common.viewProjects}
          </Button>
        </Reveal>
      </div>
    </section>
  );

  // Inside the locale layout the page title comes from its metadata.
  if (!standalone) return body;

  return (
    <div lang={localeHtmlLang[locale]} className="flex min-h-svh flex-col bg-canvas text-ink">
      {/* The root layout sets no title and not-found files take no metadata
          export, so the global 404 names itself. React 19 hoists this into
          <head>. */}
      <title>{`${dict.notFound.title} — ${dict.meta.titleSuffix}`}</title>
      <header className="container flex h-[88px] shrink-0 items-center justify-between">
        <Link href={routes.home(locale)} aria-label={companyLegalName} className="-m-2 p-2">
          <Logo />
        </Link>
        {/* The page's only route to sales, so it shows at every width; 44px
            tall for touch, the underline stays on the number itself. */}
        <a href={telHref(contact.primaryPhone)} className="group inline-flex min-h-11 items-center text-sm tabular">
          <span className="link-line">{contact.primaryPhone}</span>
        </a>
      </header>
      <main id="main" className="flex flex-1 flex-col">
        {body}
      </main>
      <footer className="container shrink-0">
        <div className="flex flex-col gap-2 border-t border-line/15 py-6 text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="label">
            © {currentYear()} {companyLegalName}
          </p>
          <p className="label">{dict.footer.rights}</p>
        </div>
      </footer>
    </div>
  );
}
