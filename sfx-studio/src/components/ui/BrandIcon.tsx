import { cn } from '@/lib/cn';
import type { BrandIconName } from './brand-icons';

export type { BrandIconName };

/**
 * Brand glyph (Simple Icons, CC0) in currentColor, drawn as a CSS mask
 * (`brand-icon` in globals.css, files from scripts/build-icons.mjs).
 * A file is requested only when its icon is rendered, so icons in sections
 * below the fold load as they approach the viewport.
 * Decorative by default; pass `title` to expose it to assistive tech.
 */
export function BrandIcon({ name, className, title }: { name: BrandIconName; className?: string; title?: string }) {
  return (
    <span
      className={cn('brand-icon', `bi-${name}`, className)}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    />
  );
}
