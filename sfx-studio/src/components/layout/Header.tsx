'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Menu, X } from 'lucide-react';
import { Link, usePathname } from '@/i18n/navigation';
import { Logo } from '@/components/brand/Logo';
import { buttonClass, ButtonLabel } from '@/components/ui/Button';
import { Magnetic } from '@/components/ui/Magnetic';
import { cn } from '@/lib/cn';
import { LanguageSwitcher } from './LanguageSwitcher';
import { SectionLink } from './SectionLink';
import { NAV_ITEMS } from './nav';

export function Header() {
  const t = useTranslations('nav');
  const a = useTranslations('a11y');
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 400 && y > last + 4 ? true : y < last - 4 ? false : (h) => h);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock scroll and handle Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    window.__lenis?.stop();
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.__lenis?.start();
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[var(--ease-out-expo)]',
          hidden && !open && '-translate-y-full',
        )}
      >
        <div
          className={cn(
            'absolute inset-0 border-b transition-[background-color,border-color,backdrop-filter] duration-500',
            scrolled || open
              ? 'border-line bg-ink/70 backdrop-blur-xl backdrop-saturate-150'
              : 'border-transparent bg-transparent',
          )}
          aria-hidden="true"
        />
        <div className="container-x relative flex h-[72px] items-center justify-between gap-6">
          <Link
            href="/"
            prefetch={pathname === '/' ? false : undefined}
            aria-label={a('home')}
            className="relative z-10 rounded-lg"
            onClick={() => setOpen(false)}
          >
            <Logo />
          </Link>

          <nav aria-label={a('mainNav')} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item}>
                  <SectionLink
                    section={item}
                    className="relative rounded-full px-4 py-2 text-sm text-fg-2 transition-colors hover:text-fg"
                  >
                    {t(item)}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher className="hidden sm:flex" />
            <div className="hidden md:block">
              <Magnetic>
                <SectionLink section="contact" className={buttonClass('primary', 'md')}>
                  <ButtonLabel>{t('cta')}</ButtonLabel>
                </SectionLink>
              </Magnetic>
            </div>
            <button
              type="button"
              className="glass relative z-10 grid h-11 w-11 place-items-center rounded-full lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? a('closeMenu') : a('openMenu')}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu: always in the DOM, hidden & inert while closed (CSS transitions) */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={a('mainNav')}
        inert={!open}
        className={cn(
          'fixed inset-0 z-40 flex flex-col bg-ink/[0.97] px-5 pb-10 pt-28 transition-[opacity,visibility] duration-500 ease-[var(--ease-out-expo)] md:px-10 lg:hidden',
          open ? 'visible opacity-100' : 'invisible opacity-0',
        )}
      >
        <nav aria-label={a('mainNav')} className="flex-1">
          <ul className="flex flex-col gap-1">
            {[...NAV_ITEMS, 'contact' as const].map((item, i) => (
              <li
                key={item}
                className={cn(
                  'transition-[opacity,transform] duration-700 ease-[var(--ease-out-expo)]',
                  open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
                )}
                style={{ transitionDelay: open ? `${60 + i * 50}ms` : '0ms' }}
              >
                <SectionLink
                  section={item}
                  onNavigate={() => setOpen(false)}
                  className="block border-b border-line py-4 font-display text-3xl tracking-tight text-fg"
                >
                  {t(item)}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center justify-between gap-4">
          <LanguageSwitcher />
          <SectionLink section="contact" onNavigate={() => setOpen(false)} className={buttonClass('primary', 'md')}>
            <ButtonLabel>{t('cta')}</ButtonLabel>
          </SectionLink>
        </div>
      </div>
    </>
  );
}
