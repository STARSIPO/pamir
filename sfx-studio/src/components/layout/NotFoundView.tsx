import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

/** Body of the 404 page (see app/global-not-found.tsx and [locale]/not-found.tsx). */
export function NotFoundView() {
  const t = useTranslations('notFound');
  return (
    <section className="container-x flex min-h-[80svh] flex-col items-start justify-center pt-32 pb-24">
      <p className="eyebrow mb-6">404</p>
      <h1 className="display-lg max-w-3xl">{t('title')}</h1>
      <p className="mt-6 max-w-xl text-lg text-fg-2">{t('text')}</p>
      <Link
        href="/"
        className="mt-10 inline-flex h-12 items-center rounded-full bg-accent px-7 text-sm font-medium text-white transition-colors hover:bg-accent-3"
      >
        {t('home')}
      </Link>
    </section>
  );
}
