import { useLocale, useTranslations } from 'next-intl';
import { Marquee } from '@/components/ui/Marquee';
import { Counter } from '@/components/ui/Counter';
import { Reveal } from '@/components/ui/Reveal';
import { site } from '@/lib/site';

/** DEMO client wordmarks — swap for real SVG logos (see README). */
const CLIENTS: { name: string; className: string }[] = [
  { name: 'NordPay', className: 'font-display font-medium tracking-[-0.04em]' },
  { name: 'fitloop', className: 'font-sans font-semibold lowercase tracking-[-0.03em]' },
  { name: 'DELIVEO', className: 'font-sans font-semibold tracking-[0.2em]' },
  { name: 'Atelier Noir', className: 'font-serif italic tracking-tight' },
  { name: 'MedLine', className: 'font-sans font-medium tracking-tight' },
  { name: 'CargoFlow', className: 'font-display tracking-[-0.03em]' },
  { name: 'LUMEN·BANK', className: 'font-sans font-semibold tracking-[0.12em]' },
  { name: 'orbita', className: 'font-display font-medium lowercase tracking-[-0.05em]' },
  { name: 'Kova Studio', className: 'font-serif tracking-tight' },
];

export function Trust() {
  const t = useTranslations('trust');
  const locale = useLocale();
  const stats = [
    { value: site.stats.projects, suffix: '+', label: t('projects') },
    { value: site.stats.years, suffix: '', label: t('years') },
    { value: site.stats.countries, suffix: '', label: t('countries') },
    { value: site.stats.rating, suffix: '/5', decimals: 1, label: t('rating') },
  ];

  return (
    <section aria-label={t('label')} className="relative py-20 md:py-28">
      <div className="container-x">
        <p className="eyebrow mb-10 text-center">{t('label')}</p>
      </div>
      <Marquee duration={45}>
        {CLIENTS.map((c) => (
          <span key={c.name} className={`mx-8 text-2xl whitespace-nowrap text-fg-3 transition-colors hover:text-fg md:mx-14 md:text-3xl ${c.className}`}>
            {c.name}
          </span>
        ))}
      </Marquee>

      <div className="container-x mt-20 md:mt-28">
        <dl className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.08}
              className={`flex flex-col-reverse gap-3 border-line px-2 py-10 md:px-8 md:py-14 ${i % 2 === 1 ? 'border-l' : ''} ${i >= 2 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}
            >
              <dt className="text-sm text-fg-2 md:text-base">{s.label}</dt>
              <dd className="font-display text-[2.6rem] leading-none font-medium tracking-[-0.05em] sm:text-5xl md:text-7xl">
                <Counter value={s.value} suffix={s.suffix} decimals={s.decimals} locale={locale} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
