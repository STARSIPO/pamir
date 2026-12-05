import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { alternates } from '@/lib/seo';
import { recordsOf } from '@/lib/messages';

export async function generateMetadata({ params }: PageProps<'/[locale]/privacy'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'privacy' });
  return { title: t('title'), alternates: alternates(locale, '/privacy') };
}

export default async function PrivacyPage({ params }: PageProps<'/[locale]/privacy'>) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('privacy');
  const sections = recordsOf(t, 'sections', ['h', 'p']);

  return (
    <article className="container-x pb-24 pt-36 md:pb-36 md:pt-44">
      <header className="max-w-4xl">
        <p className="eyebrow">{t('updated')}</p>
        <h1 className="display-lg mt-6">{t('title')}</h1>
      </header>
      <div className="mt-16 max-w-3xl space-y-12">
        {sections.map((s, i) => (
          <section key={s.h} className="border-t border-line pt-8">
            <h2 className="font-display text-xl font-medium tracking-[-0.02em] md:text-2xl">
              <span className="mr-3 text-accent-2">{String(i + 1).padStart(2, '0')}</span>
              {s.h}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-fg-2">{s.p}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
