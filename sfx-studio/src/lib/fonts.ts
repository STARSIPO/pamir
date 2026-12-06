import { preload } from 'react-dom';
import { fontFiles } from './font-files';

/**
 * Self-hosted, subset web fonts (built by `scripts/build-fonts.py`, declared
 * in src/app/fonts.css).
 *
 * Each family is split into a Latin and a Cyrillic file under one family name
 * with `unicode-range`, so the browser only downloads the Cyrillic half when a
 * page contains Cyrillic text. Preloading follows the same rule: Latin on
 * every page, Cyrillic on Russian pages only. Metric-matched fallbacks live in
 * globals.css.
 */
export function preloadFonts(locale: string) {
  const files = locale === 'ru' ? [...fontFiles.latin, ...fontFiles.cyrillic] : fontFiles.latin;
  for (const href of files) preload(href, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
}
