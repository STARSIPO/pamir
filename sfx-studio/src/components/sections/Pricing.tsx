import { useTranslations } from 'next-intl';
import { Check } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { Spotlight } from '@/components/ui/Spotlight';
import { buttonClass, ButtonLabel } from '@/components/ui/Button';
import { SectionLink } from '@/components/layout/SectionLink';
import { cn } from '@/lib/cn';
import { listOf } from '@/lib/messages';

const PLANS = ['fixed', 'team', 'hourly'] as const;

export function Pricing() {
  const t = useTranslations('pricing');

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="relative py-24 md:py-36 cv-auto [--cis:2300px] md:[--cis:2400px] xl:[--cis:1150px]">
      <div className="container-x">
        <SectionHeading id="pricing-title" index="06" eyebrow={t('eyebrow')} title={t('title')} lead={t('lead')} />

        <ul className="mt-16 grid gap-4 md:mt-20 lg:grid-cols-3">
          {PLANS.map((plan, i) => {
            const featured = plan === 'team';
            const features = listOf(t, `plans.${plan}.features`);
            return (
              <li key={plan} className="h-full">
                <Reveal delay={i * 0.08} className="h-full">
                  <Spotlight
                    className={cn(
                      'relative flex h-full flex-col rounded-3xl p-7 md:p-9',
                      featured
                        ? 'border border-accent/60 bg-gradient-to-b from-accent/[0.16] to-white/[0.02] shadow-[0_30px_80px_-30px_rgb(124_92_255/0.6)]'
                        : 'glass',
                    )}
                  >
                    {featured && (
                      <span className="absolute -top-3.5 left-7 whitespace-nowrap rounded-full bg-accent px-3.5 py-1.5 text-xs font-medium text-white shadow-[0_8px_24px_-6px_rgb(124_92_255/0.8)] md:left-9">
                        {t('popular')}
                      </span>
                    )}
                    <h3 className="font-display text-xl font-medium tracking-[-0.02em]">{t(`plans.${plan}.name`)}</h3>
                    <p className="mt-4 min-h-[3lh] text-fg-2">{t(`plans.${plan}.text`)}</p>
                    <p className="mt-8 flex items-baseline gap-2">
                      <span className="text-sm text-fg-3">{t('from')}</span>
                      <span className="font-display text-5xl font-medium tracking-[-0.05em] md:text-6xl">{t(`plans.${plan}.price`)}</span>
                    </p>
                    <p className="mt-2 text-sm text-fg-3">{t(`plans.${plan}.unit`)}</p>
                    <ul className="mt-8 space-y-3 border-t border-line pt-8">
                      {features.map((f) => (
                        <li key={f} className="flex gap-3 text-fg-2">
                          <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent-2" aria-hidden="true" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <SectionLink
                      section="contact"
                      className={cn(buttonClass(featured ? 'primary' : 'ghost', 'lg'), 'mt-10 w-full')}
                    >
                      <ButtonLabel>{t('cta')}</ButtonLabel>
                    </SectionLink>
                  </Spotlight>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
