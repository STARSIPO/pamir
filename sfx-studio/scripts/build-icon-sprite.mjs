/**
 * Builds public/icons/brands.svg — an SVG sprite with the brand icons used on
 * the site (Simple Icons, CC0). Keeping the long paths in one cached file
 * keeps them out of every HTML response and RSC payload.
 *
 *   npm run icons
 *
 * Add an icon: append its Simple Icons export name to ICONS, re-run, then use
 * <BrandIcon name="<id>" />.
 */
import { writeFileSync } from 'node:fs';
import * as si from 'simple-icons';

const ICONS = {
  react: 'siReact',
  nextdotjs: 'siNextdotjs',
  vuedotjs: 'siVuedotjs',
  nuxt: 'siNuxt',
  typescript: 'siTypescript',
  tailwindcss: 'siTailwindcss',
  flutter: 'siFlutter',
  swift: 'siSwift',
  kotlin: 'siKotlin',
  figma: 'siFigma',
  nodedotjs: 'siNodedotjs',
  nestjs: 'siNestjs',
  python: 'siPython',
  fastapi: 'siFastapi',
  telegram: 'siTelegram',
  postgresql: 'siPostgresql',
  mongodb: 'siMongodb',
  redis: 'siRedis',
  graphql: 'siGraphql',
  prisma: 'siPrisma',
  docker: 'siDocker',
  vercel: 'siVercel',
  whatsapp: 'siWhatsapp',
  github: 'siGithub',
  instagram: 'siInstagram',
  behance: 'siBehance',
  dribbble: 'siDribbble',
  x: 'siX',
};

const symbols = Object.entries(ICONS).map(([id, key]) => {
  const icon = si[key];
  if (!icon) throw new Error(`Unknown Simple Icons export: ${key}`);
  return `<symbol id="${id}" viewBox="0 0 24 24"><path d="${icon.path}"/></symbol>`;
});

const svg = `<svg xmlns="http://www.w3.org/2000/svg">${symbols.join('')}</svg>\n`;
writeFileSync(new URL('../public/icons/brands.svg', import.meta.url), svg);
console.log(`public/icons/brands.svg — ${symbols.length} icons, ${(svg.length / 1024).toFixed(1)} KB`);
console.log(`export type BrandIconName = ${Object.keys(ICONS).map((k) => `'${k}'`).join(' | ')};`);
