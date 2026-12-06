import Link from 'next/link';
import { cn } from '@/lib/utils';

/**
 * Buttons are pills with a small tracked-capital label and a thin arrow —
 * the premium redesign (2026-12). No shadow; the hover is a fill change, a
 * 4px arrow shift and a 1px press.
 *
 *  primary       solid --cta (brass on the green, deep green on paper). The one strong action per view.
 *  outline       hairline pill → fills with ink on hover.
 *  ghost         sentence-case text + arrow with a standing underline. Secondary actions.
 *  inverse       for the dark band (CTA, footer): solid band-fg.
 *  light         on photographs: solid ivory, near-black (scrim) label.
 *  outlineLight  on photographs: a frosted hairline pill.
 */
type Variant = 'primary' | 'outline' | 'ghost' | 'inverse' | 'light' | 'outlineLight';
type Size = 'md' | 'lg';

// Focus uses the site-wide :focus-visible outline (globals.css): 2px, 4px
// clear of the button, accent on light grounds and white over photographs.
// A ring with a transparent offset painted a solid 5px slab instead.
const base =
  'group relative inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-full text-[0.75rem] font-semibold uppercase tracking-[0.14em] transition-[background-color,color,border-color,transform] duration-300 ease-premium active:translate-y-px disabled:pointer-events-none';

// Hovers fill with accent-strong: the label keeps AA on it in every theme
// (warm white on the plain accent was 3.65:1). On dark grounds globals.css
// re-points accent-strong / on-accent to a light fill + dark text.
//
// Disabled ("Отправка…" while a form sends) is a quiet tinted plane with
// muted text, never a half-transparent button: opacity 50% dropped the label
// to ~2.5:1. muted on ink/10 stays ≥4.5:1 on the dark and the light grounds.
const disabledFill = 'disabled:bg-ink/10 disabled:text-muted';
const variants: Record<Variant, string> = {
  primary: cn('bg-cta text-cta-fg hover:bg-cta-hover hover:text-cta-fg-hover', disabledFill),
  outline: 'border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-canvas disabled:border-ink/15 disabled:text-muted',
  ghost: 'rounded-none text-[0.9375rem] font-medium normal-case tracking-normal text-ink active:translate-y-0 disabled:text-muted',
  inverse: 'bg-band-fg text-band hover:bg-accent-strong hover:text-on-accent disabled:bg-band-fg/15 disabled:text-band-muted',
  light: 'bg-band-fg text-scrim hover:bg-accent-strong hover:text-on-accent focus-visible:outline-white disabled:opacity-70',
  outlineLight:
    'border border-white/35 bg-white/[0.06] text-white backdrop-blur-md hover:border-white hover:bg-white hover:text-scrim focus-visible:outline-white disabled:opacity-70',
};

const sizes: Record<Size, string> = {
  md: 'h-12 px-7',
  lg: 'h-14 px-9',
};

/** Thin long arrow, drawn to sit on the label's x-height. */
export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 12"
      fill="none"
      aria-hidden="true"
      className={cn(
        'h-3 w-6 shrink-0 transition-transform duration-300 ease-premium group-hover:translate-x-1',
        className,
      )}
    >
      <path d="M0 6h22M17 1l5 5-5 5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

interface CommonProps {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AnchorProps = CommonProps & { href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>;

export function Button(props: ButtonProps | AnchorProps) {
  const { variant = 'primary', size = 'md', arrow = false, className, children } = props;
  const ghost = variant === 'ghost';
  // Ghost keeps its text-only look but a 44px tap height (touch target).
  const classes = cn(base, variants[variant], !ghost && sizes[size], ghost && 'min-h-11 px-0 py-1', className);

  const inner = (
    <>
      <span className={cn(ghost && 'link-rule pb-1')}>{children}</span>
      {arrow && <Arrow />}
    </>
  );

  if ('href' in props && props.href !== undefined) {
    const { href, variant: _v, size: _s, arrow: _a, className: _c, children: _ch, ...rest } =
      props as AnchorProps;
    const external = /^(https?:|tel:|mailto:)/.test(href);
    if (external) {
      return (
        <a
          href={href}
          className={classes}
          {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : null)}
          {...rest}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {inner}
      </Link>
    );
  }

  const { variant: _v, size: _s, arrow: _a, className: _c, children: _ch, ...rest } =
    props as ButtonProps;
  return (
    <button className={classes} {...rest}>
      {inner}
    </button>
  );
}

/**
 * The "Подробнее о проекте →" line used inside cards. Not a link itself — the
 * card is the link — so it renders a span and reacts to the card's `group`
 * hover. Sentence case, with the standing accent underline of a ghost link.
 */
export function ArrowLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-3 text-[0.9375rem] font-medium',
        className,
      )}
    >
      <span className="link-rule pb-1">{children}</span>
      <Arrow />
    </span>
  );
}
