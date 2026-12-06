'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { telegramUrl } from '@/lib/site';
import { cn } from '@/lib/cn';

// Inlined (not from the icon sprite): the button is on every page, and the
// sprite should only load with the sections that need it.
const TELEGRAM_PATH =
  'M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z';

/** Floating "Write in Telegram" button, shown once the hero is scrolled past. */
export function TelegramFab() {
  const t = useTranslations('fab');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={telegramUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('label')}
      data-cursor="Telegram"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={cn(
        'group fixed bottom-4 right-4 z-40 flex h-12 items-center gap-3 rounded-full bg-[#229ED9] px-3 text-white md:h-14 md:px-4 shadow-[0_12px_40px_-8px_rgb(34_158_217/0.7)] md:bottom-8 md:right-8',
        'transition-[transform,opacity,padding] duration-500 ease-[var(--ease-out-expo)] md:hover:pr-6',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0',
      )}
    >
      {visible && (
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#229ED9]/30 [animation-duration:2.4s] motion-reduce:hidden" aria-hidden="true" />
      )}
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="currentColor" aria-hidden="true">
        <path d={TELEGRAM_PATH} />
      </svg>
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium transition-[max-width] duration-500 ease-[var(--ease-out-expo)] group-hover:max-w-56 group-focus-visible:max-w-56 md:inline">
        {t('label')}
      </span>
    </a>
  );
}
