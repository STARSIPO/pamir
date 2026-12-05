/** Ids of the symbols in /public/icons/brands.svg (see scripts/build-icon-sprite.mjs). */
export type BrandIconName =
  | 'react' | 'nextdotjs' | 'vuedotjs' | 'nuxt' | 'typescript' | 'tailwindcss' | 'flutter' | 'swift'
  | 'kotlin' | 'figma' | 'nodedotjs' | 'nestjs' | 'python' | 'fastapi' | 'telegram' | 'postgresql'
  | 'mongodb' | 'redis' | 'graphql' | 'prisma' | 'docker' | 'vercel' | 'whatsapp' | 'github'
  | 'instagram' | 'behance' | 'dribbble' | 'x';

/**
 * Brand glyph (Simple Icons, CC0) from the cached SVG sprite, in currentColor.
 * Decorative by default; pass `title` to expose it to assistive tech.
 */
export function BrandIcon({ name, className, title }: { name: BrandIconName; className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <use href={`/icons/brands.svg#${name}`} />
    </svg>
  );
}
