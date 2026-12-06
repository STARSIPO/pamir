'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { primaryNav, contact, social, companyLegalName } from '@/content/site';
import { routes, parsePathname } from '@/i18n/routing';
import { telHref, cn } from '@/lib/utils';
import { lockScroll } from '@/lib/smooth-scroll';
import { Logo } from '@/components/brand/Logo';
import { Button, Arrow } from '@/components/ui/Button';
import { LanguageSwitcher } from './LanguageSwitcher';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Full-screen menu below `lg`, on the dark-green canvas.
 *
 *   ▲ PAMIR                               RU / RO   ╳
 *   ──────────────────────────────────────────────────
 *   О компании                                      →
 *   Проекты                                         ■   (current page: accent + square)
 *   …
 *   Отдел продаж
 *   +373 76 007 007
 *   office@… · Кишинёв, ул. Дечебал 139/5 · Пн–Сб …
 *   [ Связаться с нами → ]
 *   Facebook ↗
 *
 * Always mounted so it can fade both ways; `inert` + visibility keep it out of
 * the tab order and the accessibility tree while closed. Focus is trapped
 * inside while open and Escape closes it. Rows arrive on a short ladder
 * (CSS transitions, 40ms steps); reduced motion collapses it.
 */
export function MobileMenu({
  open,
  onClose,
  locale,
  dict,
  id = 'site-menu',
  compact = false,
}: {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  dict: Dictionary;
  /** DOM id, referenced by the menu button's aria-controls. */
  id?: string;
  /** Match the header's compact height so the top bar does not jump. */
  compact?: boolean;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const parsed = parsePathname(pathname);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;

    lockScroll(true);
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (!panel.contains(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    // Rotating a tablet into the desktop layout hides the menu; release the
    // scroll lock with it.
    const wide = window.matchMedia('(min-width: 1024px)');
    const onWide = () => wide.matches && onClose();

    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
      lockScroll(false);
      // Back to the button that opened the menu (Safari never focuses it on click).
      document.querySelector<HTMLElement>(`[aria-controls="${id}"]`)?.focus({ preventScroll: true });
    };
  }, [open, onClose, id]);

  const salesPhone = contact.phones.find((p) => p.number === contact.primaryPhone) ?? contact.phones[0];

  // Entrance ladder: each step fades up 12px once the panel is open.
  const step = (i: number) => ({
    className: cn(
      'transition-[opacity,transform] duration-400 ease-premium motion-reduce:![transition-delay:0ms]',
      open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
    ),
    style: { transitionDelay: open ? `${60 + i * 40}ms` : '0ms' },
  });
  const tail = step(primaryNav.length + 1);

  return (
    <div
      id={id}
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={dict.design.menuTitle}
      inert={!open}
      data-lenis-prevent
      className={cn(
        'fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-canvas text-ink lg:hidden',
        open ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0',
      )}
      // Visibility flips at once on open (so focus can move in on the same
      // frame) and only after the fade on close.
      style={{
        transition: open
          ? 'opacity 300ms var(--ease-premium), visibility 0s'
          : 'opacity 300ms var(--ease-premium), visibility 0s linear 300ms',
      }}
    >
      {/* Top bar mirrors the header (logo left, language beside the button),
          so opening the menu reads as one surface. */}
      <div
        className={cn(
          'container flex shrink-0 items-center justify-between gap-3',
          'h-[var(--header-h-compact)]',
          !compact && 'md:h-[var(--header-h)]',
        )}
      >
        <Link href={routes.home(locale)} onClick={onClose} aria-label={companyLegalName} className="-my-2 shrink-0 py-2">
          <Logo />
        </Link>
        <div className="flex items-center gap-1.5">
          <LanguageSwitcher current={locale} tone="dark" label={dict.footer.langLabel} />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={dict.common.close}
            className="group relative -mr-2.5 flex h-11 w-11 items-center justify-center"
          >
            <span
              aria-hidden="true"
              className="absolute h-px w-6 rotate-45 bg-current transition-transform duration-300 ease-premium group-hover:rotate-[135deg]"
            />
            <span
              aria-hidden="true"
              className="absolute h-px w-6 -rotate-45 bg-current transition-transform duration-300 ease-premium group-hover:rotate-45"
            />
          </button>
        </div>
      </div>

      <div className="container flex flex-1 flex-col pb-8 pt-4 md:pb-12 md:pt-8">
        <nav aria-label={dict.design.menuTitle}>
          <ul className="border-t border-line/15">
            {primaryNav.map((item, i) => {
              const active = parsed?.key === item.route;
              const s = step(i);
              return (
                <li key={item.route} className={cn('border-b border-line/15', s.className)} style={s.style}>
                  <Link
                    href={routes[item.route](locale)}
                    onClick={onClose}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'group flex min-h-16 items-baseline gap-4 py-3 md:min-h-20 md:gap-6',
                      active ? 'text-accent' : 'text-ink',
                    )}
                  >
                    {/* The chapter number, as on every section opener. */}
                    <span aria-hidden="true" className="w-7 shrink-0 font-display text-[1.0625rem] italic tabular text-accent md:w-9">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 flex-1 font-display text-display-lg font-normal">
                      {item.label[locale]}
                    </span>
                    {active ? (
                      <span aria-hidden="true" className="mr-2 h-2 w-2 shrink-0 self-center bg-accent" />
                    ) : (
                      <Arrow className="self-center text-muted transition-[transform,color] group-hover:text-ink" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={cn('mt-auto pt-10 md:pt-14', tail.className)} style={tail.style}>
          <div className="grid gap-5 sm:grid-cols-2 sm:items-end sm:gap-gutter">
            <div>
              <p className="kicker text-muted">{salesPhone.label[locale]}</p>
              <a
                href={telHref(salesPhone.number)}
                className="group mt-2 inline-flex min-h-11 items-center whitespace-nowrap font-display text-display-md font-normal tabular"
              >
                <span className="link-line">{salesPhone.number}</span>
              </a>
            </div>
            <div className="flex flex-col items-start text-[0.9375rem] leading-relaxed text-muted sm:pb-1">
              <a href={`mailto:${contact.email}`} className="group inline-flex min-h-11 items-center text-ink">
                <span className="link-line">{contact.email}</span>
              </a>
              <p>{contact.address[locale]}</p>
              <p>{contact.hours[locale]}</p>
            </div>
          </div>

          <Button
            href={routes.contacts(locale)}
            variant="primary"
            size="lg"
            arrow
            className="mt-6 w-full"
            onClick={onClose}
          >
            {dict.common.contactUs}
          </Button>

          {social.length > 0 && (
            <ul className="mt-3 flex items-center gap-6">
              {social.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-11 items-center gap-2 text-[0.875rem] font-medium text-muted transition-colors duration-300 hover:text-ink"
                  >
                    <span className="link-line pb-0.5">{s.name}</span>
                    <Arrow className="w-4 -rotate-45 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
