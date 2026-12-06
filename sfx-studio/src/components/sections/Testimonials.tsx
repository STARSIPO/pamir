'use client';

import { useCallback, useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { getImageProps } from 'next/image';
import { AnimatePresence, m } from 'framer-motion';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { testimonials } from '@/data/testimonials';
import { t as tr } from '@/data/types';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EASE_OUT_EXPO, usePrefersReducedMotion } from '@/lib/motion';
import { MotionProvider } from '@/components/ui/MotionProvider';
import { cn } from '@/lib/cn';

const AUTOPLAY_MS = 7000;

function Avatar({ name, photo, hue }: { name: string; photo?: string; hue: number }) {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2);
  return (
    <span
      className="relative grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-full font-display text-base font-medium text-white ring-1 ring-white/15 md:h-16 md:w-16"
      style={{ background: `linear-gradient(135deg, hsl(${hue} 80% 62%), hsl(${hue + 50} 70% 32%))` }}
    >
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element -- next/image props without its client component
        <img {...getImageProps({ src: photo, alt: '', fill: true, sizes: '64px', className: 'object-cover' }).props} alt="" />
      ) : (
        <span aria-hidden="true">{initials}</span>
      )}
    </span>
  );
}

export function Testimonials() {
  const t = useTranslations('testimonials');
  const locale = useLocale();
  const reduced = usePrefersReducedMotion();
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;

  const go = useCallback(
    (delta: number) => setState(([i]) => [(i + delta + count) % count, delta]),
    [count],
  );

  useEffect(() => {
    if (paused || reduced) return;
    const id = window.setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [index, paused, reduced, go]);

  const item = testimonials[index];

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="relative py-24 md:py-36 cv-auto [--cis:880px] md:[--cis:1070px] xl:[--cis:1110px]">
      <div className="container-x">
        <SectionHeading id="testimonials-title" index="05" eyebrow={t('eyebrow')} title={t('title')} />

        <div
          className="glass relative mt-16 overflow-hidden rounded-[2rem] p-5 sm:p-7 md:mt-20 md:p-14 lg:p-20"
          role="region"
          aria-roledescription="carousel"
          aria-label={t('title')}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') go(1);
            if (e.key === 'ArrowLeft') go(-1);
          }}
        >
          <div className="glow pointer-events-none absolute -right-[200px] -top-[200px] h-[560px] w-[560px] [--glow:rgb(112_80_255/0.3)]" aria-hidden="true" />
          <span className="pointer-events-none absolute right-6 top-3 font-display text-[5.5rem] leading-none text-accent/25 md:right-14 md:top-8 md:text-[12rem]" aria-hidden="true">
            “
          </span>

          <div className="relative min-h-[380px] md:min-h-[320px]" aria-live={paused ? 'polite' : 'off'}>
            <MotionProvider>
              <AnimatePresence mode="wait" custom={dir} initial={false}>
                <m.div
                  key={index}
                  custom={dir}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} / ${count}`}
                  initial={{ opacity: 0, x: dir * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -40 }}
                  transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                  drag={reduced ? false : 'x'}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60) go(1);
                    else if (info.offset.x > 60) go(-1);
                  }}
                  className="h-full cursor-grab active:cursor-grabbing"
                >
                  <figure className="flex h-full flex-col">
                  <div className="flex gap-1 text-accent-2" role="img" aria-label={t('rating', { rating: item.rating })}>
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="mt-8 max-w-4xl text-xl leading-[1.4] tracking-[-0.02em] text-fg md:text-3xl lg:text-[2.1rem]">
                    <p>{tr(item.text, locale)}</p>
                  </blockquote>
                  <figcaption className="mt-10 flex items-center gap-4 md:mt-14">
                    <Avatar name={item.name} photo={item.photo} hue={item.hue} />
                    <div>
                      <p className="font-medium text-fg">{item.name}</p>
                      <p className="mt-1 text-sm text-fg-2">
                        {tr(item.role, locale)}, {item.company} · <span aria-hidden="true">{item.flag}</span> {tr(item.country, locale)}
                      </p>
                    </div>
                  </figcaption>
                  </figure>
                </m.div>
              </AnimatePresence>
            </MotionProvider>
          </div>

          <div className="relative mt-10 flex items-center justify-between gap-4 border-t border-line pt-8">
            <div className="flex items-center gap-0.5 md:gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setState([i, i > index ? 1 : -1])}
                  aria-label={t('goTo', { n: i + 1 })}
                  aria-current={i === index ? 'true' : undefined}
                  className="group grid h-8 min-w-6 place-items-center"
                >
                  <span
                    className={cn(
                      'block h-1 rounded-full transition-all duration-500 ease-[var(--ease-out-expo)]',
                      i === index ? 'w-7 bg-accent-2 md:w-10' : 'w-3 bg-white/20 group-hover:bg-white/40 md:w-4',
                    )}
                  />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(-1)} aria-label={t('prev')} className="glass grid h-11 w-11 place-items-center rounded-full transition-colors hover:border-line-strong hover:bg-white/10 md:h-12 md:w-12">
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label={t('next')} className="grid h-11 w-11 place-items-center rounded-full bg-accent text-white transition-colors hover:bg-accent-3 md:h-12 md:w-12">
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
