'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import { Link, usePathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { cn } from '@/lib/cn';

export function LanguageSwitcher({ className }: { className?: string }) {
  const t = useTranslations('a11y');
  const locale = useLocale();
  const pathname = usePathname();
  useParams(); // re-render on route changes

  return (
    <nav aria-label={t('language')} className={cn('glass flex items-center rounded-full p-1 text-xs font-medium', className)}>
      {routing.locales.map((l) => {
        const active = l === locale;
        return (
          <Link
            key={l}
            href={pathname}
            locale={l}
            hrefLang={l}
            lang={l}
            prefetch={false}
            aria-current={active ? 'true' : undefined}
            className={cn(
              'grid h-8 min-w-10 place-items-center rounded-full px-2.5 uppercase tracking-wider transition-colors duration-300',
              active ? 'bg-white text-ink' : 'text-fg-2 hover:text-fg',
            )}
          >
            {l}
          </Link>
        );
      })}
    </nav>
  );
}
