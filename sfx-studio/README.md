# SFX Studio — website

Marketing site and lead machine for **SFX Studio (SFX Coding Studio)**, a web,
mobile and Telegram development studio from Chișinău, Moldova, working with
clients in the EU, US and CIS.

- English at `/`, Russian at `/ru` (language switcher in the header)
- Home: hero with a WebGL background, trusted-by logos and numbers, services,
  selected work, process timeline, tech marquee, testimonials, pricing, FAQ,
  and a lead form with file upload
- A page per case (`/work/<slug>`), privacy policy, localized 404
- Leads go to a Telegram chat through a server route. The bot token never
  leaves the server.

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) · React 19 · TypeScript |
| Styling | Tailwind CSS 4: design tokens in `src/app/globals.css` |
| Motion | Framer Motion (slider, form states), GSAP + ScrollTrigger (process timeline), Lenis (smooth scrolling), CSS + IntersectionObserver reveals |
| 3D | three.js + React Three Fiber (hero background) |
| i18n | next-intl (messages are compiled at build time) |
| Forms | Hand-written validation in the browser, zod on the server |
| Hosting | Vercel |

## Quick start

Requires **Node.js 20.9+**.

```bash
cd sfx-studio
npm install
cp .env.example .env.local   # fill in the values, see below
npm run dev                  # http://localhost:3000
```

| Command | |
|---|---|
| `npm run dev` | development server |
| `npm run build` / `npm start` | production build / serve it |
| `npm run lint` · `npm run typecheck` | ESLint · TypeScript |
| `npm run icons` | rebuild the brand-icon sprite (see [Icons](#icons)) |

## Environment variables

| Name | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | yes (production) | Public URL, e.g. `https://sfxstudio.dev`. Used for canonical links, hreflang, the sitemap, Open Graph and schema.org. |
| `TELEGRAM_BOT_TOKEN` | yes (production) | Token of the bot that delivers leads. Secret: server only. |
| `TELEGRAM_CHAT_ID` | yes (production) | Chat that receives leads (a person, a group or a channel). |

Secrets have no `NEXT_PUBLIC_` prefix, so they never reach the browser.
Never commit `.env.local`: it is git-ignored.

### Setting up the Telegram bot

1. In Telegram, open [@BotFather](https://t.me/BotFather), send `/newbot`
   and copy the token into `TELEGRAM_BOT_TOKEN`.
2. Decide where leads should arrive:
   - **To you:** send any message to your new bot.
   - **To the team:** add the bot to a group and send a message there.
3. Open `https://api.telegram.org/bot<TOKEN>/getUpdates` in a browser and copy
   `message.chat.id` into `TELEGRAM_CHAT_ID`. Group ids are negative (`-100…`).
4. Send a test request from the form. The bot posts the lead, and the attached
   brief follows as a document.

Without these two variables:
- in development, the lead is printed to the server console and the form
  reports success;
- in production, the API answers `503` and the form shows an error with a
  Telegram link, so a lead is never silently lost.

## Deploy to Vercel

1. Import the repository in Vercel.
2. Set **Root Directory** to `sfx-studio`. The framework preset (Next.js) is
   detected automatically.
3. Add the three environment variables (Production, and Preview if needed).
4. Deploy, then attach the domain and set `NEXT_PUBLIC_SITE_URL` to it.

## Replacing the demo content

Everything below is realistic **demo data**. Replace it before launch.

| What | Where |
|---|---|
| Contacts, socials, address, founding year, headline numbers (140+ projects…) | `src/lib/site.ts` |
| Every text on the site (EN and RU), pricing, FAQ | `messages/en.json`, `messages/ru.json` |
| Portfolio cases | `src/data/cases.ts`: the home grid, the case pages and the sitemap update automatically |
| Testimonials | `src/data/testimonials.ts` |
| Client logos in the trust strip | `CLIENTS` in `src/components/sections/Trust.tsx` (styled wordmarks now) |
| Favicon | `src/app/icon.svg` |
| Open Graph cards (layout) | `src/lib/og.tsx`: the texts come from the messages and the case data |
| Privacy policy | `privacy` in the message files |

**Real case images.** Case covers are generated artwork: a tinted gradient
plus an abstract UI mock-up chosen by `cover` and coloured by `hue`. To show a
real screenshot, put the file in `public/` and set `image: '/work/nordpay.jpg'`
on the case. A 16:10 image, ideally 2400 px wide, works best. It is served
through the Next.js image optimizer (resized, AVIF/WebP) as a plain `<img>`
built with `getImageProps`, so no image component code ships to the browser.

**Testimonial photos.** Put a square image (at least 160×160) in
`public/testimonials/` and set `photo`. Without a photo, a monogram is shown.

**Real client logos.** Replace the wordmarks in `Trust.tsx` with `<img>` or
inline SVG logos. Keep them monochrome (`opacity`/`grayscale`) to match the
style.

## Project structure

```
src/
  app/
    [locale]/              layout, home page, work/[slug], privacy, OG images
    api/lead/route.ts      lead form → Telegram (validation, rate limit, honeypot)
    global-not-found.tsx   localized 404 for unknown URLs
    globals.css            design tokens, utilities, animations
    fonts.css              @font-face rules (generated)
    sitemap.ts · robots.ts · icon.svg
  components/
    sections/              Hero, Trust, Services, Work, Process, Stack,
                           Testimonials, Pricing, Faq, Contact
    case/                  generated case covers
    layout/                SiteShell, Header, Footer, TelegramFab, SmoothScroll,
                           CustomCursor, MotionEngine (reveals, parallax)…
    three/                 WebGL hero background
    ui/                    Button, Magnetic, Marquee, Counter, Reveal…
  data/                    cases and testimonials (EN + RU)
  i18n/                    next-intl routing and navigation
  lib/                     site facts, SEO helpers, OG cards, lead rules, fonts,
                           scrolling
  proxy.ts                 locale routing (Next.js 16 name for middleware)
messages/                  UI copy: en.json, ru.json
public/fonts · public/icons
scripts/                   build-fonts.py, build-icons.mjs
```

### Adding a language

1. Add the locale to `src/i18n/routing.ts` and to `LOCALES` in `src/lib/lead.ts`.
2. Add `messages/<locale>.json`, copied from `en.json`.
3. Translate the data files. `L10n` in `src/data/types.ts` follows the
   routing, so TypeScript flags every entry still missing the new language.
4. If the language needs other glyphs, extend `SUBSETS` in
   `scripts/build-fonts.py` and rebuild the fonts.

## Lead form

- Fields: name, email or Telegram, project type (multiple choice), budget,
  description, and an optional brief file.
  - File limits: up to 4 MB (Vercel caps request bodies at 4.5 MB).
  - Allowed types: PDF, DOC/DOCX, TXT, RTF, ODT, PNG/JPG, ZIP.
- Validation runs in the browser (instant, localized messages) and again on the
  server with zod.
- Spam protection: a hidden honeypot field and a per-IP limit of 5 requests per
  10 minutes. The limit is in-memory, per serverless instance. For heavy
  traffic, move it to Vercel KV or Upstash.
- Fallback channels are always visible next to the form: the floating Telegram
  button, plus Telegram, WhatsApp and email links.

## SEO

- Per-page titles, descriptions, Open Graph and Twitter tags.
- Generated share cards (1200×630, rendered at build time): one per language
  for the home page, and one per case with its colour, title and key results.
- `hreflang` alternates and canonical URLs. `sitemap.xml` and `robots.txt` are
  generated from the data.
- schema.org: `Organization` and `WebSite` on every page, `FAQPage` for the
  FAQ, `CreativeWork` for case pages.
- Unknown URLs return a real `404` with `noindex`.

## Performance

Measured with Lighthouse 12.8 (mobile: simulated slow 4G and 4× CPU slowdown) on
a production build served over HTTP/2 with pre-compressed brotli files, as a CDN
serves them. Eight runs for each home page, three to five for case pages:

| Page | Performance (median) | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| `/` mobile | 92–97 (95) | 100 | 100 | 100 |
| `/ru` mobile | 95–97 (96) | 100 | 100 | 100 |
| `/work/*` mobile | 99–100 (99) | 100 | 100 | 100 |
| any page, desktop | 100 | 100 | 100 | 100 |

On mobile, FCP is about 0.9–1.0 s and CLS is 0. LCP (1.8–2.3 s) and TBT
(150–300 ms on the home page, under 100 ms on case pages) vary from run to run:
- when the scripts finish loading before the first frame is shown, Lighthouse
  charges their download to LCP;
- most of TBT is the start-up of React and the Next.js runtime, plus the first
  layout of the page.

Lighthouse slows down the CPU of the machine it runs on by 4×, so a slower or
busy machine shows a higher TBT and a lower score for the same page. These runs
were made on a shared cloud VM; earlier runs of a near-identical build on a
quieter VM gave the home page a median of 97–98.

> Measure the deployed site (e.g. PageSpeed Insights) and look at several
> runs. A local `next start` serves files over HTTP/1.1 with gzip and scores a
> few points lower on mobile.

What keeps it fast:
- **Progressive WebGL.**
  - The hero paints a CSS gradient first.
  - three.js loads only after the first interaction, on hardware-accelerated
    WebGL.
  - It is skipped for `prefers-reduced-motion`, and pauses off-screen.
- **Fonts.**
  - Self-hosted, subset to the weights in use, and split into Latin and
    Cyrillic files: about 50 KB on English pages.
  - The fonts each page needs are preloaded.
  - Metric-matched fallbacks mean no layout shift.
- **Lazy loading.**
  - `content-visibility: auto` on sections below the fold.
  - GSAP loads only near the process section.
  - Framer Motion is used only by the testimonials slider and the lead form.
    Both are still server-rendered in place, but their code loads as separate
    chunks that are compiled after the first paint
    (`src/components/sections/lazy.tsx`). They are deliberately not wrapped in
    `<Suspense>`: React would stream such large boundaries into a hidden
    `<div>` at the end of the page and move them with a script, so they would
    be invisible without JavaScript. The animation features load after the
    first interaction, or once the page is idle.
  - Case mock-ups on the home page render as they approach the viewport.
  - Brand icons are small files drawn with a CSS mask. Each file is requested
    only when its icon is rendered.
- **Mostly server-rendered markup.** Client JavaScript is limited to the
  interactive parts. Only the message namespaces the client needs are sent to
  the browser.
- **Cheap effects.**
  - Glows are radial gradients rather than `filter: blur()`.
  - The film grain turns on after load.
  - The counters are formatted on the server, so the browser loads no `Intl`
    data for them.

## Accessibility

- Semantic landmarks, a skip link, and focus moved to the section heading on
  in-page navigation.
- Visible focus rings, and keyboard support for every control: menu, FAQ
  (native `<details>`), slider (arrow keys), form.
- Text contrast meets WCAG AA (white on the accent is 4.9:1).
- Form errors are linked with `aria-describedby`. Status messages use live
  regions.
- `prefers-reduced-motion` turns off smooth scrolling, WebGL, parallax,
  counters, the custom cursor and entrance animations.
- Tested at 360, 768, 1280 and 1920 px widths.

## Fonts

Inter Tight (body) and Unbounded (display), both SIL Open Font License 1.1.
The licences are in `public/fonts/`. The font files, `src/app/fonts.css`,
`src/lib/font-files.ts` and the WOFF copies in `src/lib/og-fonts/` (the share
card renderer can't read WOFF2) are generated. To change weights or
characters:

```bash
python3 -m venv .venv-fonts && .venv-fonts/bin/pip install fonttools brotli
.venv-fonts/bin/python scripts/build-fonts.py
```

File names carry a content hash, so they are cached for a year
(`next.config.ts`).

## Icons

UI icons come from `lucide-react`. Brand icons (tech stack, socials) come from
[Simple Icons](https://simpleicons.org) (CC0). `npm run icons` writes one SVG
per icon to `public/icons/` (the names carry a content hash, so they are cached
for a year), plus `src/app/brand-icons.css` and `src/components/ui/brand-icons.ts`.
`<BrandIcon>` draws an icon as a CSS mask in `currentColor`.

To add an icon, append it to `ICONS` in `scripts/build-icons.mjs`, run
`npm run icons`, and use `<BrandIcon name="…" />`.
