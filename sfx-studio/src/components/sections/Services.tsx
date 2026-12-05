import { useTranslations } from 'next-intl';
import { Globe, Smartphone, Send, PenTool, Server, LifeBuoy, ArrowUpRight, type LucideIcon } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Spotlight } from '@/components/ui/Spotlight';
import { Reveal } from '@/components/ui/Reveal';

const SERVICES: { key: string; icon: LucideIcon }[] = [
  { key: 'web', icon: Globe },
  { key: 'mobile', icon: Smartphone },
  { key: 'telegram', icon: Send },
  { key: 'design', icon: PenTool },
  { key: 'backend', icon: Server },
  { key: 'support', icon: LifeBuoy },
];

export function Services() {
  const t = useTranslations('services');

  return (
    <section id="services" aria-labelledby="services-title" className="relative py-24 md:py-36 cv-auto [--cis:2900px] md:[--cis:1900px] xl:[--cis:1420px]">
      <div className="container-x">
        <SectionHeading id="services-title" index="01" eyebrow={t('eyebrow')} title={t('title')} lead={t('lead')} />

        <ul className="mt-16 grid gap-4 md:mt-20 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ key, icon: Icon }, i) => (
            <li key={key} className="h-full">
            <Reveal delay={(i % 3) * 0.08} className="h-full">
              <Spotlight className="glass group flex h-full min-h-[340px] flex-col rounded-3xl p-7 md:p-9">
                <div className="flex items-start justify-between">
                  <span className="relative grid h-14 w-14 place-items-center rounded-2xl border border-line bg-gradient-to-br from-accent/25 to-transparent text-accent-2 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-6 group-hover:scale-110">
                    <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
                    <span className="absolute inset-0 -z-10 rounded-2xl bg-accent/40 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm text-fg-3" aria-hidden="true">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-14 font-display text-2xl font-medium tracking-[-0.03em]">{t(`items.${key}.title`)}</h3>
                <p className="mt-4 mb-8 leading-relaxed text-fg-2">{t(`items.${key}.text`)}</p>
                <div className="mt-auto flex items-center justify-between border-t border-line pt-5">
                  <span className="text-xs tracking-wide text-fg-3">{t(`items.${key}.tags`)}</span>
                  <ArrowUpRight
                    className="h-5 w-5 text-fg-3 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45 group-hover:text-accent-2"
                    aria-hidden="true"
                  />
                </div>
              </Spotlight>
            </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
