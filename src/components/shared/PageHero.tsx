import { cn } from '@/lib/utils';
import { splitWords, typo } from '@/lib/text';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';

/**
 * Opening block for inner pages (below the solid header). Typography only:
 * a label row with a hairline, a calm light title (display-lg — only the home
 * page sets text-hero) and a short lead set to the right on wide screens.
 * `children` lands under the lead (filters, a button).
 *
 *   О компании ──────────────────────────────────────────────
 *   Строим жилые комплексы                 Short lead, two or
 *   в Кишинёве                             three lines.
 *
 * tone
 *   canvas — dark green page ground (default; legacy 'sand')
 *   alt    — the lighter green plane
 *   light  — warm-neutral light section (`.surface-light`): a light start under
 *            the dark header, so the page does not open as one dark sheet
 *   band   — the deepest green (legacy 'dark')
 */
type Tone = 'canvas' | 'alt' | 'light' | 'band' | 'sand' | 'dark';

const toneClass: Record<Tone, string> = {
  canvas: 'border-t border-line/10 bg-canvas text-ink',
  sand: 'border-t border-line/10 bg-canvas text-ink',
  alt: 'bg-canvas-alt text-ink',
  light: 'surface-light bg-canvas text-ink',
  band: 'bg-band text-band-fg',
  dark: 'bg-band text-band-fg',
};

export function PageHero({
  eyebrow,
  title,
  subtitle,
  tone = 'canvas',
  className,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  tone?: Tone;
  className?: string;
  children?: React.ReactNode;
}) {
  const band = tone === 'band' || tone === 'dark';
  const muted = band ? 'text-band-muted' : 'text-muted';
  return (
    <section className={cn('relative overflow-hidden', toneClass[tone], className)}>
      {/* A faint brass glow in the top corner: the opener has depth without
          a picture. Decorative only. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[20%] -top-[60%] h-[140%] w-[70%] rounded-full bg-accent/[0.07] blur-3xl"
      />
      <Container className="relative pb-[clamp(3rem,6vw,5.5rem)] pt-[clamp(2.75rem,6vw,6rem)]">
        {eyebrow && (
          <div className="flex items-center gap-4">
            <Reveal className={cn('kicker shrink-0', muted)}>{eyebrow}</Reveal>
            <span aria-hidden="true" className={cn('rule-draw h-px flex-1', band ? 'bg-band-fg/15' : 'bg-line/15')} />
          </div>
        )}
        {/* 7/5 below xl, 8/4 from xl: the lead starts on column 8, then 9 —
            the same line as the SectionHeading asides. */}
        <div className={cn('grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-gutter', eyebrow && 'mt-7 md:mt-10')}>
          <Reveal stagger className="lg:col-span-7 xl:col-span-8">
            {/* Leading 1.08 on phones: at three lines the RO comma-below
                accents (ș, ț) must not touch the capitals under them. */}
            <h1 className="max-w-[20ch] font-display text-display-xl font-normal text-balance max-sm:leading-[1.04]">
              {splitWords(title)}
            </h1>
          </Reveal>
          {(subtitle || children) && (
            <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8 lg:pb-1.5 xl:col-span-4 xl:col-start-9">
              {subtitle && (
                <p className={cn('max-w-[46ch] text-pretty text-base leading-relaxed md:text-[1.0625rem]', muted)}>
                  {typo(subtitle)}
                </p>
              )}
              {children && <div className={cn(subtitle && 'mt-6')}>{children}</div>}
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}
