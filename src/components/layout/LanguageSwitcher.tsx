'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { locales, localeNames, type Locale } from '@/i18n/config';
import { parsePathname, switchLocalePath } from '@/i18n/routing';
import { cn } from '@/lib/utils';

/**
 * RU / RO — two short codes and a thin slash. No pills, no flags.
 *
 * Both codes are full strength: the current language is marked by a standing
 * 1px underline, the other draws its underline on hover. Neither recedes by
 * opacity — over a hero photo white 13px type needs every bit of its 4.5:1.
 * Each link is a 44×44 target so the switcher is usable beside the menu
 * button on a phone; the switch keeps the reader on the same page
 * (switchLocalePath).
 *
 * tone
 *   auto  — follows currentColor (the header: white over the hero, ink when solid)
 *   light — on photographs
 *   dark  — on canvas
 *   band  — on the contrast band (footer)
 */
type Tone = 'auto' | 'light' | 'dark' | 'band';

const toneClass: Record<Tone, string> = {
  auto: '',
  light: 'text-white',
  dark: 'text-ink',
  band: 'text-band-fg',
};

export function LanguageSwitcher({
  current,
  tone = 'auto',
  label,
  className,
}: {
  current: Locale;
  tone?: Tone;
  /** Accessible name of the group, e.g. dict.footer.langLabel. */
  label?: string;
  className?: string;
}) {
  const pathname = usePathname();
  const parsed = parsePathname(pathname);

  return (
    <div
      role="group"
      aria-label={label}
      className={cn('flex items-center text-[0.8125rem] font-medium', toneClass[tone], className)}
    >
      {locales.map((l, i) => {
        const active = l === current;
        return (
          <span key={l} className="flex items-center">
            {i > 0 && (
              <span aria-hidden="true" className="opacity-40">
                /
              </span>
            )}
            <Link
              href={switchLocalePath(l, parsed)}
              hrefLang={l}
              lang={l}
              aria-current={active ? 'true' : undefined}
              className="group inline-flex h-11 min-w-11 items-center justify-center"
            >
              <span
                className={cn(
                  'pb-0.5',
                  active
                    ? 'bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-bottom bg-no-repeat'
                    : 'link-line',
                )}
              >
                {localeNames[l]}
              </span>
            </Link>
          </span>
        );
      })}
    </div>
  );
}
