import path from 'node:path';
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin({
  requestConfig: './src/i18n/request.ts',
  experimental: {
    // ICU messages are compiled at build time: no message parser in the browser.
    messages: { path: './messages', format: 'json', locales: 'infer', precompile: true },
  },
});

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // The app lives in a sub-folder of a larger repository: keep file tracing
  // (and Turbopack's root, which follows it) inside this folder.
  outputFileTracingRoot: path.resolve(__dirname),
  // Don't (re)write AGENTS.md on every `next dev`.
  agentRules: false,
  images: { formats: ['image/avif', 'image/webp'] },
  experimental: {
    // Server-rendered, localized 404 for unknown URLs (app/global-not-found.tsx)
    globalNotFound: true,
    agentUpgrade: false,
    // Note: `inlineCss` was measured and rejected — it duplicates the CSS in
    // the RSC payload (HTML 72 KB → 43 KB gzipped without it).
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // Font and icon file names carry a content hash (scripts/build-fonts.py,
      // scripts/build-icons.mjs): cache them for good.
      { source: '/fonts/:file*.woff2', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/icons/:file*.svg', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    ];
  },
};

export default withNextIntl(nextConfig);
