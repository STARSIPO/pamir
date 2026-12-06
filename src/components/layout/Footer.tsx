import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { footerNav, contact, social, companyLegalName } from '@/content/site';
import { routes } from '@/i18n/routing';
import { telHref, currentYear, cn } from '@/lib/utils';
import { Logo } from '@/components/brand/Logo';
import { Arrow } from '@/components/ui/Button';
import { typo, NBSP } from '@/lib/text';
import { LanguageSwitcher } from './LanguageSwitcher';
import { BackToTop } from './Header';

/**
 * "Кишинёв, ул. Дечебал 139/5, офис 1": an abbreviation stays with the name
 * after it ("ул. Дечебал", "str. Decebal") and the house number, office and
 * its number travel as one unit, so a narrow column breaks as
 * "Кишинёв, ул. Дечебал / 139/5, офис 1" and never strands "офис 1".
 */
function typesetAddress(text: string): string {
  return typo(text)
    .replace(/(^|\s)(\p{L}{1,4}\.) (?=\S)/gu, `$1$2${NBSP}`)
    .replace(/, (?=[^,]+$)/, `,${NBSP}`)
    .replace(/ (\d+)$/, `${NBSP}$1`);
}

/**
 * Footer on the dark band. Short: who we are, where to go, how to call,
 * where the office is; then the name of the house set across the full
 * measure, and the legal row. On most pages it follows a band section
 * (LeadSection / CtaBand), so it opens with an in-container hairline rather
 * than a new block: the two read as one dark plane. Where the page ends on
 * another ground the band edge itself divides and the hairline is dropped.
 *
 *   ────────────────────────────────────────────────────────────────────
 *   PAMIR               НАВИГАЦИЯ        КОНТАКТЫ          ОФИС
 *   Застройщик жилых    О компании       Отдел продаж      Кишинёв, ул. Дечебал…
 *   комплексов…         Проекты          +373 76 007 007   Пн–Сб: 9:00–18:00
 *   Facebook ↗          …                …                 e-mail
 *
 *   P    A    M    I    R           (the wordmark, fading into the band)
 *   ────────────────────────────────────────────────────────────────────
 *   © 2026 Pamir Construct. Все права…   Политика   RU / RO   Наверх ↑
 *
 * Phone: logo + tagline, then navigation | phones side by side, then the
 * office (address, hours, e-mail) across the full width.
 */
export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="relative overflow-hidden bg-band text-band-fg">
      <div className="container relative">
        {/* `:last-of-type`, not `:last-child`: the FAQ page closes <main>
            with a JSON-LD <script> after its band section. */}
        <div className="border-t border-band-fg/15 pt-[clamp(3.5rem,7vw,6rem)] [main:not(:has(>section.bg-band:last-of-type))+footer_&]:border-transparent">
          <div className="grid grid-cols-2 gap-x-gutter gap-y-12 md:grid-cols-3 lg:grid-cols-12">
            {/* Brand + social */}
            <div className="col-span-2 md:col-span-3 lg:col-span-4">
              <Link href={routes.home(locale)} aria-label={companyLegalName} className="-my-2 inline-flex py-2">
                <Logo />
              </Link>
              <p className="mt-6 max-w-[30ch] text-pretty font-display text-[1.375rem] leading-snug text-band-fg/85 md:text-[1.5rem]">
                {typo(dict.footer.tagline)}
              </p>
              {social.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-x-8">
                  {social.map((s) => (
                    <li key={s.name}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex h-11 items-center gap-2 text-[0.9375rem] text-band-fg"
                      >
                        <span className="link-line pb-0.5">{s.name}</span>
                        <Arrow className="w-4 -rotate-45 text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <Column title={dict.footer.nav} className="lg:col-span-2">
              {footerNav.map((item) => (
                <li key={item.route}>
                  <FooterLink href={routes[item.route](locale)}>{item.label[locale]}</FooterLink>
                </li>
              ))}
            </Column>

            <Column title={dict.footer.contacts} className="lg:col-span-3">
              {contact.phones.map((p) => (
                <li key={p.number} className="mb-3 last:mb-0">
                  <span className="block text-[0.8125rem] text-band-muted">{p.label[locale]}</span>
                  <FooterLink href={telHref(p.number)} className="tabular whitespace-nowrap lg:min-h-8">
                    {p.number}
                  </FooterLink>
                </li>
              ))}
            </Column>

            <Column title={dict.footer.office} className="col-span-2 md:col-span-1 lg:col-span-3">
              <li className="text-pretty text-[0.9375rem] leading-relaxed text-band-fg">
                <p className="py-1.5">{typesetAddress(contact.address[locale])}</p>
              </li>
              <li className="mt-3 text-[0.9375rem] leading-relaxed">
                <span className="block text-[0.8125rem] text-band-muted">{dict.footer.hours}</span>
                {/* "Пн–Сб: 9:00–18:00 · Вс: выходной" — one schedule per line. */}
                {contact.hours[locale].split(' · ').map((part) => (
                  <span key={part} className="block text-band-fg">
                    {part}
                  </span>
                ))}
              </li>
              <li className="mt-3">
                <FooterLink href={`mailto:${contact.email}`} className="max-w-full">
                  <span className="break-all">{contact.email}</span>
                </FooterLink>
              </li>
            </Column>
          </div>

          <Wordmark className="mt-16 md:mt-24" />

          {/* Legal row. Phone: ©, then privacy, then language ↔ back-to-top.
              From lg: one line, © left and the controls right. */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-band-fg/15 pb-5 pt-4 lg:flex-nowrap lg:gap-x-8 lg:pb-6">
            <p className="basis-full text-[0.8125rem] leading-relaxed text-band-muted lg:mr-auto lg:basis-auto">
              © {currentYear()} {companyLegalName}. {dict.footer.rights}
            </p>
            <Link
              href={routes.privacy(locale)}
              className="group inline-flex h-11 basis-full items-center text-[0.8125rem] text-band-muted transition-colors duration-300 hover:text-band-fg sm:basis-auto"
            >
              <span className="link-line pb-0.5">{dict.footer.privacy}</span>
            </Link>
            <LanguageSwitcher current={locale} tone="band" label={dict.footer.langLabel} className="-mx-3" />
            <BackToTop label={dict.design.backToTop} className="ml-auto text-band-fg lg:ml-0" />
          </div>
        </div>
      </div>
    </footer>
  );
}

/**
 * The name of the house set across the full measure in the display serif,
 * letter-spaced to fill it exactly (SVG `textLength`, so it holds at every
 * width without measuring), fading down into the band. Decorative: the
 * logo above is the named link.
 */
function Wordmark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1000 150"
      className={cn('block h-auto w-full select-none text-band-fg', className)}
    >
      <defs>
        <linearGradient id="footer-wordmark-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.2" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.03" />
        </linearGradient>
      </defs>
      <text
        x="0"
        y="146"
        textLength="1000"
        lengthAdjust="spacing"
        fill="url(#footer-wordmark-fade)"
        className="font-display"
        style={{ fontSize: 205, letterSpacing: 0 }}
      >
        PAMIR
      </text>
    </svg>
  );
}

function Column({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn('min-w-0', className)}>
      <h2 className="kicker text-band-muted">{title}</h2>
      <ul className="mt-4 lg:mt-5">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const external = /^(tel:|mailto:)/.test(href);
  const classes = cn(
    // min-w-11: a short label still gets a 44px-wide target; the text stays
    // on the column edge.
    'group inline-flex min-h-11 min-w-11 items-center py-1.5 text-[0.9375rem] leading-snug text-band-fg lg:min-h-9',
    className,
  );
  const inner = <span className="link-line pb-0.5">{children}</span>;
  return external ? (
    <a href={href} className={classes}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}
