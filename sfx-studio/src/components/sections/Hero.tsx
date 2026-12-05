import { useLocale, useTranslations } from 'next-intl';
import { ArrowDown } from 'lucide-react';
import { HeroBackground } from '@/components/three/HeroBackground';
import { buttonClass, ButtonLabel } from '@/components/ui/Button';
import { Magnetic } from '@/components/ui/Magnetic';
import { SectionLink } from '@/components/layout/SectionLink';

export function Hero() {
  const t = useTranslations('hero');
  const locale = useLocale();

  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-[72px]">
      <HeroBackground />

      <div className="container-x flex flex-1 flex-col justify-center py-16 md:py-24">
        <p className="eyebrow hero-in mb-8 flex items-center gap-3 md:mb-10" style={{ '--i': 0 } as React.CSSProperties}>
          <span className="h-px w-8 bg-accent-2" aria-hidden="true" />
          {t('eyebrow')}
        </p>

        <h1
          id="hero-title"
          className="display-xl"
          style={locale === 'ru' ? ({ '--display-xl-size': 'clamp(2rem, 6.3vw, 7.25rem)' } as React.CSSProperties) : undefined}
        >
          <span className="hero-in block" style={{ '--i': 1 } as React.CSSProperties}>
            {t('titleA')}
          </span>
          <span className="hero-in block" style={{ '--i': 2 } as React.CSSProperties}>
            {t('titleB')}
          </span>
          <span className="hero-in block" style={{ '--i': 3 } as React.CSSProperties}>
            <span className="text-gradient">{t('titleAccent')}</span>
            <span className="text-accent-2">.</span>
          </span>
        </h1>

        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12 lg:items-end">
          <p className="hero-in max-w-xl text-lg leading-relaxed text-fg-2 md:text-xl lg:col-span-6" style={{ '--i': 4 } as React.CSSProperties}>
            {t('subtitle')}
          </p>
          <div className="fade-up flex flex-wrap items-center gap-3 lg:col-span-6 lg:justify-end" style={{ '--i': 5 } as React.CSSProperties}>
            <Magnetic>
              <SectionLink section="contact" className={buttonClass('primary', 'lg')} data-cursor="Let’s talk">
                <ButtonLabel>{t('ctaPrimary')}</ButtonLabel>
              </SectionLink>
            </Magnetic>
            <Magnetic>
              <SectionLink section="work" className={buttonClass('ghost', 'lg')}>
                <ButtonLabel arrow={false}>{t('ctaSecondary')}</ButtonLabel>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </SectionLink>
            </Magnetic>
          </div>
        </div>
      </div>

      <div className="container-x fade-up pb-8" style={{ '--i': 6 } as React.CSSProperties}>
        <div className="flex items-center justify-between border-t border-line pt-6 text-sm text-fg-2">
          <p className="flex items-center gap-3">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-success" aria-hidden="true" />
            {t('availability')}
          </p>
          <p className="hidden items-center gap-3 sm:flex" aria-hidden="true">
            {t('scroll')}
            <span className="relative h-8 w-[1px] overflow-hidden bg-line-strong">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-hint_2s_var(--ease-in-out-quart)_infinite] bg-fg" />
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
