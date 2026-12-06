import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Manrope, Cormorant_Garamond } from 'next/font/google';
import { companyLegalName } from '@/content/site';
import { SITE_THEME, THEME_COLOR, themeBootScript } from '@/config/theme';

// Body: Manrope — a calm geometric grotesk with full Cyrillic and the
// Romanian comma-below letters (ș ț ă î â). Variable, so every UI weight
// (400–600) comes from one file per subset.
const sans = Manrope({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  variable: '--font-sans',
  display: 'swap',
});

// Display: Cormorant Garamond — the editorial serif of the premium redesign
// (2026-12). Weights start at 400 on purpose: its 300 hairlines vanish on the
// deep green ground, so display type is set `font-normal` (400) and never
// `font-light`. The italic carries the accent words of the large headlines.
const display = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://pamirconstruct.md';

export const viewport: Viewport = {
  themeColor: THEME_COLOR[SITE_THEME],
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Title (per-locale default + template) is owned by the [locale] layout.
  applicationName: companyLegalName,
  formatDetection: { telephone: true },
  // Icons come from the file conventions beside this layout — icon.svg and
  // apple-icon.png — which Next links with the basePath applied (a manual
  // `icons` block is not prefixed, and 404s under /pamir on GitHub Pages).
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ru"
      data-theme={SITE_THEME}
      className={`${sans.variable} ${display.variable}`}
      // The boot script may swap data-theme for a ?theme= preview before paint.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        {/* No JS: the header never learns it has scrolled, so it would stay
            transparent with white type over light sections. Give it the solid
            bar it settles into after scroll (Header.tsx). */}
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              '<style>[data-site-header]{background-color:rgb(var(--canvas))!important;color:rgb(var(--ink))!important;text-shadow:none!important;border-color:rgb(var(--line)/0.1)!important}</style>',
          }}
        />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
