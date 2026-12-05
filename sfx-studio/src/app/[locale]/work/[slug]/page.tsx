import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { cases, getCase } from '@/data/cases';
import { t as tr } from '@/data/types';
import { alternates, localeUrl } from '@/lib/seo';
import { site } from '@/lib/site';
import { CaseCover } from '@/components/case/CaseCover';
import { Reveal } from '@/components/ui/Reveal';
import { buttonClass, ButtonLabel } from '@/components/ui/Button';
import { Magnetic } from '@/components/ui/Magnetic';
import { SectionLink } from '@/components/layout/SectionLink';

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => cases.map((c) => ({ locale, slug: c.slug })));
}

export async function generateMetadata({ params }: PageProps<'/[locale]/work/[slug]'>): Promise<Metadata> {
  const { locale, slug } = await params;
  const item = getCase(slug);
  if (!item) return {};
  const title = `${item.client} — ${tr(item.title, locale)}`;
  const description = tr(item.summary, locale);
  return {
    title,
    description,
    alternates: alternates(locale, `/work/${slug}`),
    openGraph: { type: 'article', title, description, url: localeUrl(locale, `/work/${slug}`) },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function CasePage({ params }: PageProps<'/[locale]/work/[slug]'>) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const item = getCase(slug);
  if (!item) notFound();

  const t = await getTranslations('case');
  const idx = cases.findIndex((c) => c.slug === slug);
  const next = cases[(idx + 1) % cases.length];

  const facts = [
    { k: t('client'), v: item.client },
    { k: t('industry'), v: tr(item.industry, locale) },
    { k: t('country'), v: tr(item.country, locale) },
    { k: t('year'), v: String(item.year) },
    { k: t('duration'), v: tr(item.duration, locale) },
    { k: t('team'), v: tr(item.team, locale) },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: `${item.client} — ${tr(item.title, locale)}`,
    description: tr(item.summary, locale),
    dateCreated: String(item.year),
    inLanguage: locale,
    url: localeUrl(locale, `/work/${slug}`),
    creator: { '@id': `${site.url}/#organization` },
    keywords: item.stack.join(', '),
  };

  return (
    <article className="relative">
      {/* Hero */}
      <header className="relative overflow-hidden pt-36 md:pt-44">
        <div
          className="glow pointer-events-none absolute -right-[150px] -top-[310px] h-[900px] w-[1100px]"
          style={{ '--glow': `hsl(${item.hue} 90% 60% / 0.26)` } as React.CSSProperties}
          aria-hidden="true"
        />
        <div className="container-x relative">
          <Link href="/#work" className="group inline-flex items-center gap-2 text-sm text-fg-2 transition-colors hover:text-fg">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            {t('back')}
          </Link>
          <p className="eyebrow fade-up mt-12" style={{ '--i': 0 } as React.CSSProperties}>
            {item.client} · {tr(item.industry, locale)}
          </p>
          <h1 className="display-lg fade-up mt-6 max-w-5xl text-balance" style={{ '--i': 1 } as React.CSSProperties}>
            {tr(item.title, locale)}
          </h1>
          <p className="fade-up mt-8 max-w-2xl text-lg leading-relaxed text-fg-2 md:text-xl" style={{ '--i': 2 } as React.CSSProperties}>
            {tr(item.summary, locale)}
          </p>

          <dl className="fade-up mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 md:grid-cols-3 lg:grid-cols-6" style={{ '--i': 3 } as React.CSSProperties}>
            {facts.map((f) => (
              <div key={f.k}>
                <dt className="eyebrow">{f.k}</dt>
                <dd className="mt-3 text-fg">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="container-x mt-16 md:mt-20">
        <div className="fade-up" style={{ '--i': 4 } as React.CSSProperties}>
          <CaseCover item={item} priority className="aspect-[4/3] rounded-[2rem] md:aspect-[16/8]" sizes="100vw" />
        </div>
      </div>

      {/* Metrics */}
      <section aria-labelledby="results-title" className="container-x py-20 md:py-28">
        <h2 id="results-title" className="sr-only">{t('results')}</h2>
        <dl className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
          {item.metrics.map((m, i) => (
            <Reveal key={m.value} delay={i * 0.08} className="flex flex-col-reverse gap-3 bg-ink p-8 md:p-12">
              <dt className="text-fg-2">{tr(m.label, locale)}</dt>
              <dd className="font-display text-5xl font-medium tracking-[-0.05em] text-gradient md:text-7xl">{m.value}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* Story: challenge → solution → result */}
      <div className="container-x space-y-20 pb-24 md:space-y-28 md:pb-36">
        <Story index="01" title={t('challenge')}>
          <p>{tr(item.challenge, locale)}</p>
        </Story>
        <Story index="02" title={t('solution')}>
          <p>{tr(item.solution, locale)}</p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {item.solutionPoints.map((p) => (
              <li key={p.en} className="glass flex gap-3 rounded-2xl p-5 text-base text-fg-2">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent-2" aria-hidden="true" />
                {tr(p, locale)}
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <h3 className="eyebrow mb-4">{t('stack')}</h3>
            <ul className="flex flex-wrap gap-2">
              {item.stack.map((s) => (
                <li key={s} className="rounded-full border border-line px-4 py-2 text-sm text-fg-2">{s}</li>
              ))}
            </ul>
          </div>
        </Story>
        <Story index="03" title={t('result')}>
          <p>{tr(item.result, locale)}</p>
        </Story>

        {item.quote && (
          <Reveal>
            <figure className="glass relative overflow-hidden rounded-[2rem] p-8 md:p-16">
              <span className="pointer-events-none absolute right-6 top-3 font-display text-[5.5rem] leading-none text-accent/25 md:right-14 md:top-4 md:text-[11rem]" aria-hidden="true">“</span>
              <blockquote className="relative max-w-4xl pt-10 text-2xl leading-snug tracking-[-0.02em] md:pt-0 md:text-4xl">
                <p>{tr(item.quote.text, locale)}</p>
              </blockquote>
              <figcaption className="relative mt-10 text-fg-2">
                <span className="font-medium text-fg">{item.quote.author}</span> · {tr(item.quote.role, locale)}
              </figcaption>
            </figure>
          </Reveal>
        )}
      </div>

      {/* CTA */}
      <section aria-labelledby="case-cta" className="container-x pb-24 md:pb-32">
        <div className="relative overflow-hidden rounded-[2rem] border border-accent/40 bg-gradient-to-br from-accent/25 via-accent/5 to-transparent p-8 md:p-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h2 id="case-cta" className="display-lg">{t('ctaTitle')}</h2>
              <p className="mt-6 max-w-xl text-lg text-fg-2">{t('ctaText')}</p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Magnetic>
                <SectionLink section="contact" className={buttonClass('light', 'lg')}>
                  <ButtonLabel>{t('ctaButton')}</ButtonLabel>
                </SectionLink>
              </Magnetic>
            </div>
          </div>
        </div>
      </section>

      {/* Next case */}
      <nav aria-label={t('next')} className="border-t border-line">
        <Link href={`/work/${next.slug}`} className="group container-x block py-16 md:py-24" data-cursor={t('next').split(' ')[0]}>
          <p className="eyebrow">{t('next')}</p>
          <div className="mt-6 flex items-center justify-between gap-8">
            <p className="display-lg max-w-4xl transition-colors duration-500 group-hover:text-accent-2">{next.client}</p>
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-line-strong transition-all duration-500 group-hover:border-accent group-hover:bg-accent md:h-24 md:w-24">
              <ArrowUpRight className="h-6 w-6 transition-transform duration-500 group-hover:rotate-45 md:h-8 md:w-8" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-4 max-w-2xl text-fg-2">{tr(next.title, locale)}</p>
        </Link>
      </nav>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    </article>
  );
}

function Story({ index, title, children }: { index: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section className="grid gap-6 border-t border-line pt-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-display text-sm text-accent-2">{index}</p>
          <h2 className="display-md mt-3">{title}</h2>
        </div>
        <div className="text-lg leading-relaxed text-fg-2 md:text-xl lg:col-span-8">{children}</div>
      </section>
    </Reveal>
  );
}
