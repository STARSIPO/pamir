import { useLocale, useTranslations } from 'next-intl';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { cases } from '@/data/cases';
import { t as tr } from '@/data/types';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { CaseCover } from '@/components/case/CaseCover';
import { Parallax } from '@/components/ui/Parallax';
import { buttonClass, ButtonLabel } from '@/components/ui/Button';
import { Magnetic } from '@/components/ui/Magnetic';
import { SectionLink } from '@/components/layout/SectionLink';

export function Work() {
  const t = useTranslations('work');
  const tc = useTranslations('case');
  const locale = useLocale();

  return (
    <section id="work" aria-labelledby="work-title" className="relative py-24 md:py-36 cv-auto [--cis:4400px] md:[--cis:3300px] xl:[--cis:3600px]">
      <div className="container-x">
        <SectionHeading id="work-title" index="02" eyebrow={t('eyebrow')} title={t('title')} lead={t('lead')} />

        <ul className="mt-16 grid gap-x-6 gap-y-16 md:mt-24 md:grid-cols-2 md:gap-y-24">
          {cases.map((c, i) => (
            <li key={c.slug} className={i % 2 === 1 ? 'md:mt-40' : ''}>
              <Reveal>
                <Link
                  href={`/work/${c.slug}`}
                  className="group block rounded-3xl"
                  data-cursor={t('viewCase').split(' ')[0]}
                >
                  <Parallax amount={i % 2 === 1 ? 40 : 20} className="overflow-hidden rounded-3xl">
                    <CaseCover
                      item={c}
                      lazy
                      className="aspect-[4/3] rounded-3xl transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.035]"
                      sizes="(min-width: 768px) 50vw, 100vw"
                    />
                  </Parallax>

                  <div className="mt-7 flex items-start justify-between gap-6">
                    <div>
                      <p className="eyebrow mb-3">
                        {c.client} · {tr(c.industry, locale)} · {c.year}
                      </p>
                      <h3 className="font-display text-xl font-medium leading-snug tracking-[-0.03em] md:text-2xl">
                        {tr(c.title, locale)}
                      </h3>
                    </div>
                    <span className="glass mt-1 grid h-12 w-12 shrink-0 place-items-center rounded-full transition-colors duration-500 group-hover:border-accent group-hover:bg-accent">
                      <ArrowUpRight className="h-5 w-5 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45" aria-hidden="true" />
                      <span className="sr-only">{t('viewCase')}</span>
                    </span>
                  </div>

                  <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-5">
                    {c.metrics.map((m) => (
                      <div key={m.value} className="flex flex-col-reverse">
                        <dt className="mt-1 text-xs leading-snug text-fg-3 md:text-sm">{tr(m.label, locale)}</dt>
                        <dd className="font-display text-lg font-medium tracking-tight text-fg md:text-2xl">{m.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={tc('stack')}>
                    {c.stack.map((s) => (
                      <li key={s} className="rounded-full border border-line px-3 py-1 text-xs text-fg-2">
                        {s}
                      </li>
                    ))}
                  </ul>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-20 flex justify-center md:mt-28">
          <Magnetic>
            <SectionLink section="contact" className={buttonClass('ghost', 'lg')}>
              <ButtonLabel>{t('all')}</ButtonLabel>
            </SectionLink>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
