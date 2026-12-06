'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { primaryNav, contact, companyLegalName } from '@/content/site';
import { routes, parsePathname } from '@/i18n/routing';
import { telHref, cn } from '@/lib/utils';
import { getLenis } from '@/lib/smooth-scroll';
import { Logo } from '@/components/brand/Logo';
import { Button, Arrow } from '@/components/ui/Button';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileMenu } from './MobileMenu';

const MENU_ID = 'site-menu';

/**
 * Site header.
 *
 *   ▲ PAMIR    О компании  Проекты  Услуги  Вопросы и ответы  Контакты  │  RU / RO  [ Связаться с нами ]
 *   ▲ PAMIR                                             RU / RO  [☎]  ═   (below lg)
 *
 * Over a hero photograph (home, project pages) it starts transparent with
 * white type; after a few pixels of scroll it settles into a compact, solid
 * dark-green bar with a hairline, so it stays legible over light sections
 * too. Everywhere else it is solid from the start and a spacer keeps the page
 * below it. Below `lg` the nav collapses into the menu button that opens the
 * full-screen <MobileMenu>; the language switch and a call button stay in the
 * bar (they fit a 360px screen).
 *
 * The current page is marked by a standing 2px accent underline (and accent
 * type on the solid bar), so the state never rests on colour alone.
 *
 * Without JavaScript the observer never runs, so the static HTML would keep
 * the transparent bar (white type) over light sections; a <noscript> style in
 * the root layout pins `[data-site-header]` to the solid bar instead.
 */
export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname();
  const parsed = parsePathname(pathname);
  const isHome = !parsed?.key && pathname.replace(/\/$/, '') === `/${locale}`;
  // Only the project page itself opens on a full-bleed photo; the apartment
  // selector and apartment pages below it start on the canvas.
  const isProjectDetail = parsed?.key === 'projects' && !!parsed.slug && !parsed.rest?.length;
  const overHero = isHome || isProjectDetail;

  const [scrolled, setScrolled] = useState(false);
  // The menu remembers the path it was opened on, so any navigation closes it
  // by derivation — no effect, no extra render.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const open = menuPath === pathname;
  const closeMenu = useCallback(() => setMenuPath(null), []);
  const sentinelRef = useRef<HTMLDivElement>(null);

  // A sentinel pinned 20px down the document replaces a scroll listener: the
  // header state is a boolean, so it needs a threshold crossing, not a
  // position stream. Keeps the main thread free of per-frame scroll work.
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const transparent = overHero && !scrolled;
  // Visible text first, so the accessible name contains the label (WCAG 2.5.3).
  const callName = `${dict.common.call}: ${contact.primaryPhone}`;

  return (
    <>
      <div ref={sentinelRef} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-5 h-px" />

      <header
        data-site-header=""
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b',
          'transition-[background-color,color,border-color] duration-300 ease-premium',
          // Solid dark green once compact: a translucent bar lets photos and
          // light sections bleed through and the white type loses its ground.
          transparent
            ? // A soft shadow under the type, not a band over the photo: the
              // hero keeps its sky, the labels keep their edge on pale facades.
              'border-transparent bg-transparent text-white [text-shadow:0_1px_10px_rgb(var(--scrim)/0.45)]'
            : // Frosted deep green once it scrolls: the page glides under
              // it, ivory paper chapters included, and the type keeps its
              // ground. Solid canvas at the top of pages with no hero.
              cn('text-ink', scrolled ? 'glass border-line/10' : 'border-transparent bg-canvas'),
        )}
      >
        <div
          className={cn(
            'container flex items-center justify-between gap-3 transition-[height] duration-300 ease-premium',
            'h-[var(--header-h-compact)]',
            !scrolled && 'md:h-[var(--header-h)]',
          )}
        >
          <Link href={routes.home(locale)} aria-label={companyLegalName} className="-my-2 shrink-0 py-2">
            <Logo />
          </Link>

          {/* Desktop */}
          <div className="hidden items-center lg:flex">
            <nav aria-label={dict.design.menuTitle}>
              <ul className="flex items-center gap-5 xl:gap-8">
                {primaryNav.map((item) => {
                  const active = parsed?.key === item.route;
                  return (
                    <li key={item.route}>
                      <Link
                        href={routes[item.route](locale)}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'group relative inline-flex h-11 items-center whitespace-nowrap text-[0.875rem] font-medium',
                          'transition-colors duration-300 ease-premium',
                          active && !transparent && 'text-accent',
                        )}
                      >
                        <span className={cn('pb-1', active ? 'link-current' : 'link-line')}>
                          {item.label[locale]}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <span aria-hidden="true" className="mx-4 h-4 w-px bg-current opacity-25 xl:mx-6" />

            <LanguageSwitcher current={locale} tone="auto" label={dict.footer.langLabel} className="-mx-1.5" />

            <a
              href={telHref(contact.primaryPhone)}
              className="group ml-6 hidden h-11 items-center whitespace-nowrap text-[0.875rem] font-medium tabular 2xl:inline-flex"
            >
              <span className="link-line pb-1">{contact.primaryPhone}</span>
            </a>

            <Button
              href={routes.contacts(locale)}
              variant="primary"
              size="md"
              className="ml-4 h-11 px-5 text-[0.6875rem] [text-shadow:none] xl:ml-6 xl:px-6"
            >
              {dict.common.contactUs}
            </Button>
          </div>

          {/* Below lg: language, call, menu */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <LanguageSwitcher current={locale} tone="auto" label={dict.footer.langLabel} />
            <a
              href={telHref(contact.primaryPhone)}
              aria-label={callName}
              className={cn(
                'inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-cta text-cta-fg [text-shadow:none]',
                'transition-colors duration-300 ease-premium hover:bg-cta-hover hover:text-cta-fg-hover sm:px-5',
              )}
            >
              <Phone aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.5} />
              <span className="hidden text-[0.6875rem] font-semibold uppercase tracking-[0.14em] sm:inline">{dict.common.call}</span>
            </a>
            <button
              type="button"
              onClick={() => setMenuPath(pathname)}
              aria-label={dict.common.menu}
              aria-expanded={open}
              aria-controls={MENU_ID}
              aria-haspopup="dialog"
              className="group -mr-2.5 flex h-11 w-11 flex-col items-end justify-center gap-[7px] px-2.5"
            >
              <span aria-hidden="true" className="block h-px w-6 bg-current" />
              <span
                aria-hidden="true"
                className="block h-px w-4 bg-current transition-[width] duration-300 ease-premium group-hover:w-6"
              />
            </button>
          </div>
        </div>
      </header>

      {!overHero && <div aria-hidden="true" className="h-[var(--header-h-compact)] md:h-[var(--header-h)]" />}

      <MobileMenu
        id={MENU_ID}
        open={open}
        onClose={closeMenu}
        locale={locale}
        dict={dict}
        compact={scrolled}
      />
    </>
  );
}

/**
 * "Наверх ↑" — used in the footer. Lives here, in the chrome's client module,
 * so the footer itself stays a Server Component. Scrolls through Lenis when it
 * drives the page, natively otherwise, and hands keyboard focus back to the
 * top of the document.
 */
export function BackToTop({ label, className }: { label: string; className?: string }) {
  const toTop = () => {
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { duration: 0.8 });
    } else {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
    document.querySelector<HTMLElement>('header a[href]')?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      className={cn('group inline-flex h-11 items-center gap-3 text-[0.8125rem] font-medium', className)}
    >
      <span className="link-line pb-0.5">{label}</span>
      <Arrow className="w-5 -rotate-90 group-hover:-translate-y-1 group-hover:translate-x-0" />
    </button>
  );
}
