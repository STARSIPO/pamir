import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next internals, generated OG images (so /en/opengraph-image
  // is served as is, without a redirect) and any file with an extension
  // (sitemap.xml, robots.txt, icons, fonts…).
  matcher: ['/((?!api|_next|_vercel|.*opengraph-image|.*\\..*).*)'],
};
