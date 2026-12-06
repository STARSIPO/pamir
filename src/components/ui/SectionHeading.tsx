import { cn } from '@/lib/utils';
import { splitWords, typo } from '@/lib/text';
import { Reveal } from './Reveal';

/**
 * Line measure per size, in `ch` of the heading's own display size (so it
 * scales with the clamp()). Roughly 17–24 characters a line: a headline sets
 * in two or three balanced lines, never one word per line.
 */
const measure = {
  xl: 'lg:max-w-[18ch]',
  lg: 'lg:max-w-[22ch]',
  md: 'lg:max-w-[26ch]',
} as const;

/**
 * Section opener used across the site.
 *
 *   02 — Проекты ─────────────────────────────────────────   (label + hairline)
 *   Избранные жилые                              short supporting text,
 *   комплексы                                    or an action link
 *
 * `index` is the section number ("02"); `eyebrow` its name. The hairline draws
 * in as the section enters view; the title arrives word by word (≤0.7s).
 * `size` defaults to `lg`: section titles stay calm, a step below the page h1.
 * `tone="light"` is for the contrast band (text-band-fg). On a light section
 * (Section tone="light") the default tone follows the light tokens.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
  action,
  align = 'left',
  tone = 'dark',
  size = 'lg',
  className,
  as: Heading = 'h2',
  rule = true,
  id,
}: {
  index?: string;
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Right-aligned slot beside the title (a link, a button). */
  action?: React.ReactNode;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  size?: 'xl' | 'lg' | 'md';
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  rule?: boolean;
  /** id of the heading element (for a section's aria-labelledby). */
  id?: string;
}) {
  const light = tone === 'light';
  const muted = light ? 'text-band-muted' : 'text-muted';
  const center = align === 'center';
  // Beside the title, the supporting text sits on the 12-column grid
  // (columns 9–12), so its left edge is the same col-9 line as every other
  // right-hand column on the page (About lead, hero subtitle, PageHero lead).
  const aside = !center && !!(subtitle || action);

  return (
    <div className={cn(center && 'text-center', className)}>
      {(eyebrow || index) && (
        <div className={cn('flex items-center gap-4', center && 'justify-center')}>
          {/* The chapter number in serif italic, the name in tracked
              capitals: the opener of every premium chapter. */}
          <Reveal className={cn('flex shrink-0 items-baseline gap-3', muted)}>
            {index && (
              <span className="font-display text-[1.25rem] italic leading-none tabular text-accent">
                {index}
              </span>
            )}
            {eyebrow && <span className="kicker">{eyebrow}</span>}
          </Reveal>
          {rule && !center && (
            <span
              aria-hidden="true"
              className={cn('rule-draw h-px flex-1', light ? 'bg-band-fg/15' : 'bg-line/15')}
            />
          )}
        </div>
      )}

      <div
        className={cn(
          'flex flex-col gap-5',
          (eyebrow || index) && 'mt-6 md:mt-9',
          aside && 'lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-gutter',
        )}
      >
        {/* The measure sits on the heading itself: `ch` resolves against the
            element's own font size, so on the 16px wrapper 16ch was ~180px
            and a display headline broke one word per line. */}
        <Reveal stagger={typeof title === 'string'} className={cn(aside && 'lg:col-span-8 lg:min-w-0')}>
          <Heading
            id={id}
            className={cn(
              'font-display font-normal text-balance',
              size === 'xl' && 'text-display-xl',
              size === 'lg' && 'text-display-lg',
              size === 'md' && 'text-display-md',
              !center && measure[size],
              center && 'mx-auto max-w-[20ch]',
              light ? 'text-band-fg' : 'text-ink',
            )}
          >
            {splitWords(title)}
          </Heading>
        </Reveal>

        {(subtitle || action) && (
          <Reveal
            delay={0.08}
            className={cn(
              'flex flex-col gap-5',
              aside && 'items-start lg:col-span-4 lg:col-start-9 lg:min-w-0 lg:pb-2',
              center && 'mx-auto items-center',
            )}
          >
            {subtitle && (
              <p className={cn('max-w-[42ch] text-pretty text-base leading-relaxed md:text-[1.0625rem]', muted)}>
                {typeof subtitle === 'string' ? typo(subtitle) : subtitle}
              </p>
            )}
            {action}
          </Reveal>
        )}
      </div>
    </div>
  );
}
