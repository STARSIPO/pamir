import { useTranslations } from 'next-intl';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/cn';
import { ProcessAnimator } from './ProcessAnimator';

const STEPS = ['discovery', 'design', 'development', 'launch', 'support'] as const;

/**
 * Animated timeline (server-rendered). <ProcessAnimator/> scrubs the progress
 * line and lights up each step with GSAP ScrollTrigger as it is reached.
 */
export function Process() {
  const t = useTranslations('process');


  return (
    <section id="process" aria-labelledby="process-title" className="relative py-24 md:py-36 cv-auto [--cis:1450px] md:[--cis:1430px] xl:[--cis:1170px]">
      <div className="glow pointer-events-none absolute left-0 top-1/3 -mt-[140px] h-[780px] w-[780px] -translate-x-1/2 [--glow:rgb(112_80_255/0.13)]" aria-hidden="true" />
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading id="process-title" index="03" eyebrow={t('eyebrow')} title={t('title')} lead={t('lead')} align="stack" />
          </div>
        </div>

        <div data-process-root className="relative lg:col-span-6 lg:col-start-7">
          {/* Track + animated progress */}
          <div className="absolute bottom-6 left-[23px] top-6 w-px bg-line" aria-hidden="true" />
          <div
            data-process-line
            className="process-line absolute bottom-6 left-[23px] top-6 w-px origin-top bg-gradient-to-b from-accent-2 via-accent to-accent/0"
            aria-hidden="true"
          />

          <ol className="relative space-y-14 md:space-y-20">
            {STEPS.map((key, i) => (
              <li key={key} data-step className="group grid grid-cols-[48px_1fr] gap-6 md:gap-10">
                <span
                  className={cn(
                    'relative z-10 grid h-12 w-12 place-items-center rounded-full border border-line-strong bg-ink font-display text-sm text-fg-3',
                    'transition-[background-color,border-color,color,box-shadow] duration-500',
                    'group-data-[active]:border-accent group-data-[active]:bg-accent group-data-[active]:text-white group-data-[active]:shadow-[0_0_30px_rgb(124_92_255/0.7)]',
                  )}
                  aria-hidden="true"
                >
                  0{i + 1}
                </span>
                <div data-body className="pt-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                    <h3 className="font-display text-2xl font-medium tracking-[-0.03em] md:text-3xl">{t(`steps.${key}.title`)}</h3>
                    <span className="rounded-full border border-line px-3 py-1 text-xs text-fg-2">{t(`steps.${key}.time`)}</span>
                  </div>
                  <p className="mt-4 max-w-lg leading-relaxed text-fg-2">{t(`steps.${key}.text`)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <ProcessAnimator />
    </section>
  );
}
