import type { Config } from 'tailwindcss';

/**
 * Every colour is a CSS variable set per theme in src/app/globals.css
 * (data-theme="warm" | "dark" | "stone"). Utilities stay semantic — `bg-canvas`,
 * `text-ink`, `text-muted`, `bg-band` — so switching the theme never needs a
 * component edit. Raw hex values do not belong in components.
 */
const rgb = (v: string) => `rgb(var(${v}) / <alpha-value>)`;

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  // `.container` is defined by hand in globals.css: a fluid measure with a
  // clamp() gutter reads calmer than Tailwind's stepped breakpoint widths.
  corePlugins: { container: false },
  theme: {
    // Architectural geometry: square corners everywhere. `full` stays for the
    // pill buttons, the plan filter chips, the header call button, the
    // «Смотреть» cursor bubble, the first screen's dot and the soft brass glows;
    // form and selector controls, frames and pictures stay square.
    borderRadius: {
      none: '0',
      DEFAULT: '0',
      sm: '0',
      md: '0',
      lg: '0',
      xl: '0',
      '2xl': '0',
      '3xl': '0',
      full: '9999px',
    },
    extend: {
      colors: {
        canvas: { DEFAULT: rgb('--canvas'), alt: rgb('--canvas-alt') },
        surface: rgb('--surface'),
        ink: rgb('--ink'),
        muted: rgb('--muted'),
        accent: {
          DEFAULT: rgb('--accent'),
          soft: rgb('--accent-soft'),
          strong: rgb('--accent-strong'),
        },
        'on-accent': rgb('--on-accent'),
        // Button fill: the brand green in the green theme, ink in the others.
        cta: { DEFAULT: rgb('--cta'), fg: rgb('--cta-fg'), hover: rgb('--cta-hover'), 'fg-hover': rgb('--cta-fg-hover') },
        band: { DEFAULT: rgb('--band'), fg: rgb('--band-fg'), muted: rgb('--band-muted') },
        // Field errors: `danger` on canvas / canvas-alt / surface, `danger-band`
        // on the contrast band. Both hold AA (≥4.5:1) in every theme.
        danger: { DEFAULT: rgb('--danger'), band: rgb('--danger-on-band') },
        line: rgb('--line'),
        scrim: rgb('--scrim'),

        // Legacy names from the first design, mapped onto the theme so older
        // screens (the /preview directions) keep rendering coherently.
        brand: { DEFAULT: rgb('--accent'), 600: rgb('--accent-strong'), 700: rgb('--accent-strong') },
        graphite: { DEFAULT: rgb('--band'), 900: rgb('--scrim') },
        sand: rgb('--canvas'),
        stone: rgb('--canvas-alt'),
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // One display ramp for the serif (Cormorant Garamond). A serif with a
        // small x-height reads a size smaller than a grotesk, so the ramp is
        // larger than the 2026-09 one; tracking stays near zero (serifs need
        // far less tightening than Inter Tight did).
        hero: ['clamp(3.25rem, 1.4rem + 6.6vw, 9.75rem)', { lineHeight: '0.92', letterSpacing: '-0.022em' }],
        'display-xl': ['clamp(2.75rem, 1.4rem + 4.6vw, 7rem)', { lineHeight: '0.96', letterSpacing: '-0.018em' }],
        'display-lg': ['clamp(2.375rem, 1.35rem + 3.3vw, 5.25rem)', { lineHeight: '1', letterSpacing: '-0.015em' }],
        'display-md': ['clamp(1.875rem, 1.2rem + 1.9vw, 3.125rem)', { lineHeight: '1.06', letterSpacing: '-0.01em' }],
        'display-sm': ['clamp(1.5rem, 1.18rem + 0.85vw, 1.9375rem)', { lineHeight: '1.16', letterSpacing: '-0.004em' }],
        lead: ['clamp(1.0625rem, 0.96rem + 0.32vw, 1.25rem)', { lineHeight: '1.68', letterSpacing: '0' }],
        label: ['0.8125rem', { lineHeight: '1.4', letterSpacing: '0.01em' }],
        // Legacy alias.
        'display-2xl': ['clamp(3.25rem, 1.4rem + 6.6vw, 9.75rem)', { lineHeight: '0.92', letterSpacing: '-0.022em' }],
      },
      spacing: {
        // Vertical rhythm between sections, and the grid gutter. More air
        // than 2026-09: the premium chapters breathe.
        section: 'clamp(4.75rem, 9vw, 9.5rem)',
        'section-sm': 'clamp(3.5rem, 6vw, 6.25rem)',
        gutter: 'clamp(1rem, 2.2vw, 2.25rem)',
        header: 'var(--header-h)',
      },
      letterSpacing: {
        label: '0.01em',
      },
      maxWidth: {
        prose: '64ch',
        measure: '1680px',
      },
      boxShadow: {
        card: 'none',
        float: '0 40px 80px -40px rgb(0 0 0 / 0.35)',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.22, 1, 0.36, 1)',
        arch: 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      transitionDuration: {
        400: '400ms',
        600: '600ms',
        900: '900ms',
        1200: '1200ms',
        1600: '1600ms',
      },
      // Motion is short and quiet: arrivals ≤0.6s over ≤16px, the hero photo
      // settles from a barely visible 3% zoom. Reduced motion flattens all of
      // it (globals.css), and nothing is gated on an animation finishing.
      keyframes: {
        // Transform-only so content is NEVER gated on the animation completing.
        'fade-up': {
          from: { transform: 'translateY(12px)' },
          to: { transform: 'translateY(0)' },
        },
        'hero-in': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'hero-zoom': {
          from: { transform: 'scale(1.12)' },
          to: { transform: 'scale(1)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'line-in': {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.4s cubic-bezier(0.22,1,0.36,1) both',
        'hero-in': 'hero-in 0.6s cubic-bezier(0.22,1,0.36,1) both',
        'hero-zoom': 'hero-zoom 2.6s cubic-bezier(0.22,1,0.36,1) both',
        'fade-in': 'fade-in 1.2s cubic-bezier(0.22,1,0.36,1) both',
        'line-in': 'line-in 0.6s cubic-bezier(0.65,0,0.35,1) both',
      },
    },
  },
  plugins: [],
};

export default config;
