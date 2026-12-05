import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { preloadFonts } from '@/lib/fonts';
import { Providers } from './Providers';
import { Header } from './Header';
import { Footer } from './Footer';
import { TelegramFab } from './TelegramFab';
import { JsonLd } from './JsonLd';

// Only the namespaces used by client components are serialized to the browser.
const CLIENT_NAMESPACES = ['nav', 'a11y', 'fab', 'testimonials', 'contact'] as const;

/**
 * The HTML document around every page: used by the locale layout and by the
 * global 404 page (app/global-not-found.tsx), which renders outside of it.
 */
export async function SiteShell({ locale, children }: { locale: string; children: React.ReactNode }) {
  preloadFonts(locale);
  const t = await getTranslations({ locale, namespace: 'a11y' });
  const messages = await getMessages({ locale });
  const clientMessages = Object.fromEntries(CLIENT_NAMESPACES.map((ns) => [ns, messages[ns]]));

  return (
    <html lang={locale} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- the App Router document, rendered by app/ layouts */}
      <head>
        {/* Flags that JS runs, before first paint — scroll reveals only hide content then */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="bg-ink text-fg antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-white"
        >
          {t('skip')}
        </a>
        <NextIntlClientProvider locale={locale} messages={clientMessages}>
          <Providers>
            <Header />
            <main id="main" tabIndex={-1} className="outline-none">
              {children}
            </main>
            <Footer />
            <TelegramFab />
          </Providers>
        </NextIntlClientProvider>
        <div className="noise" aria-hidden="true" />
        <JsonLd locale={locale} />
      </body>
    </html>
  );
}
