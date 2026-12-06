import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { locales, isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { buildMetadata } from '@/lib/seo';
import { projects, getProject } from '@/content/projects';
import { routes } from '@/i18n/routing';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { Arrow, Button } from '@/components/ui/Button';
import { FeatureIcon } from '@/components/ui/FeatureIcon';
import { ProjectHero } from '@/components/project/ProjectHero';
import { Gallery } from '@/components/project/Gallery';
import { Floorplans } from '@/components/project/Floorplans';
import { Media } from '@/components/ui/Media';
import { ProjectRow, rowSizes } from '@/components/projects/ProjectRow';
import { confirmedAvailability } from '@/components/projects/availability';
import { LeadSection } from '@/components/home/LeadSection';
import { ProjectNews } from '@/components/project/ProjectNews';
import { listNews } from '@/lib/news/repository';
import { SelectorTeaser } from '@/components/inventory/selector/SelectorTeaser';
import { DemoNotice } from '@/components/inventory/DemoNotice';
import { CostCalculator } from '@/components/inventory/calculator/CostCalculator';
import { getInventory, stats } from '@/lib/inventory/repository';
import type { Apartment } from '@/lib/inventory/types';
import type { AvailabilityStatus, Floorplan } from '@/content/types';
import { pricedProjects } from '@/lib/pricing/engine';
import { cn } from '@/lib/utils';
import { typo } from '@/lib/text';

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

/** Static export: only the slugs above exist. */
export const dynamicParams = false;

export async function generateMetadata(
  props: {
    params: Promise<{ locale: string; slug: string }>;
  }
): Promise<Metadata> {
  const params = await props.params;
  const locale = (isLocale(params.locale) ? params.locale : 'ru') as Locale;
  const project = getProject(params.slug);
  if (!project) return {};
  return buildMetadata({
    locale,
    routeKey: 'projects',
    slug: project.slug,
    title: project.name[locale],
    description: project.excerpt[locale],
  });
}

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Framing of the About picture, per project. With no second picture, About
 * shows a detail of the hero render — zoomed toward `origin` so it reads as a
 * second view, not a repeat of the hero a screen above. `origin` places the
 * zoomed window the way object-position places a crop (0% = left/top edge).
 * `aspect` is the source's width / height, so `sizes` can follow the width
 * the picture is painted at (see AboutPicture).
 *
 * Block 2 has one render: About frames its crown — the curved dark volume,
 * the bay-window column and the yellow fin — cut off above the lower floors,
 * so there is no ground, no park and no whole-tower silhouette to echo the
 * hero. 1.6× keeps the 1400px source near native size in the lg frame.
 *
 * With three or more spare pictures, About takes one of them — `src`, or the
 * last one — and the gallery keeps the rest. Botanic Star shows the courtyard
 * head-on (the playground, the benches, the spruce in the middle): it sits
 * beside the "landscaped courtyard" row of the facts, and its centred
 * composition already holds a 4:5 crop.
 */
type Frame = { src?: string; aspect?: number; position?: string; zoom?: number; origin?: string };
const ABOUT_FRAME: Record<string, Frame> = {
  'botanic-star-2-blocks-3-4': { aspect: 1.21, position: '80% 55%', zoom: 1.25, origin: '65% 75%' },
  'botanic-star-2-block-2': { aspect: 1.375, position: '50% 50%', zoom: 1.6, origin: '36% 14%' },
  'eco-house': { aspect: 0.861, position: '40% 50%' },
  'botanic-star-2-block-1': { aspect: 1.78, position: '49% 50%' },
  'botanic-star': { src: '/photos/projects/botanic-star/gallery-3.jpg', aspect: 1.5, position: '50% 50%' },
};

/**
 * Advantage columns follow the count, so rows fill evenly where they can:
 * 3 → 3, 4 → 2 then 4, 5 → 2, 3 then 5, 6 → 3, 7 and 8 → 2 then 4. Full class
 * strings, so Tailwind sees every one. Below md the list is one column.
 */
const ADVANTAGE_GRID: Record<number, string> = {
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-2 lg:grid-cols-4',
  5: 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
  6: 'md:grid-cols-3',
};

/**
 * A plan card, told by the stock when the project has a real (non-demo)
 * inventory: the floors its room count occupies and whether any of it is on
 * sale — the same story the selector tells, where the content alone says
 * «Уточняется». Area stays as the content has it: a card holds one figure,
 * the units of a room count span several (the selector shows each).
 */
function withStock(plan: Floorplan, apartments: Apartment[]): Floorplan {
  const units = apartments.filter((a) => a.rooms === plan.rooms);
  if (units.length === 0) return plan;
  const floors = units.map((a) => a.floor);
  const lo = Math.min(...floors);
  const hi = Math.max(...floors);
  const range = lo === hi ? String(lo) : `${lo}–${hi}`;
  const s = stats(units);
  const status: AvailabilityStatus = s.available > 0 ? 'available' : s.reserved > 0 ? 'reserved' : 'sold';
  return { ...plan, floor: { ru: range, ro: range }, status, available: s.available > 0 };
}

type Tone = 'light' | 'canvas';

/**
 * Project page. One idea per section, the same opener everywhere — an index
 * and a name on a hairline — and the grounds alternate, light and dark green,
 * so a long page never reads as one heavy dark sheet:
 *
 *   Hero        full-bleed photograph (a split at xl for small renders);
 *               «Выбрать квартиру» leads when the project has a selector
 *   About       statement + specs as a hairline table, a tall picture
 *               beside them unless exactly two pictures make the gallery
 *   Selector    the way into the apartment selector (only with inventory;
 *               the demo notice under it while the stock is demo)
 *   Advantages  hairline rows with thin icons (≤2 items: rows under the specs)
 *   Gallery     editorial image grid + lightbox (2+ pictures)
 *   Plans       drawings in 1px frames (only with plans; floors and status
 *               from the stock when it is real) — and the cost calculator
 *               for projects priced in src/config/pricing.json, on the same
 *               ground: the apartments and what they cost are one band
 *   Location    district, nearby list, route, map
 *   News        the project's news (only when there is any)
 *   More        two other projects as framed rows
 *   Lead        the contrast band, runs into the footer
 *
 * Numbers and grounds both follow the sections actually present: the first
 * band after the hero is light, then they alternate.
 */
export default async function ProjectPage(props: { params: Promise<{ locale: string; slug: string }> }) {
  const params = await props.params;
  const locale = (isLocale(params.locale) ? params.locale : 'ru') as Locale;
  const dict = getDictionary(locale);
  const project = getProject(params.slug);
  if (!project) notFound();

  const d = dict.projectDetail;
  const name = project.name[locale];
  const renderCaption = project.coverKind === 'render' ? dict.design.render : undefined;

  // Every distinct picture of the project except the one the hero already
  // shows full-bleed (the cover counts: Eco House's second render lives there).
  // Two or more make a gallery. Fewer, and About carries the picture itself —
  // the spare one, or a detail of the hero — so no page runs from the hero to
  // the map without a photograph. Three or more, and About still takes one
  // (the frame's pick, else the last) while the rest stay a gallery.
  const heroSrc = project.hero ?? project.cover;
  const pictures = Array.from(
    new Set([project.cover, ...project.gallery].filter((src): src is string => !!src)),
  ).filter((src) => src !== heroSrc);
  const aboutFrame = ABOUT_FRAME[project.slug] ?? {};
  const aboutSrc =
    pictures.length < 2
      ? (pictures[0] ?? heroSrc)
      : pictures.length >= 3
        ? (pictures.find((src) => src === aboutFrame.src) ?? pictures[pictures.length - 1])
        : undefined;
  const gallery = pictures.length >= 2 ? pictures.filter((src) => src !== aboutSrc) : [];

  // One or two advantages do not carry a section and a heading of their
  // own: they join the specs as rows.
  const advantagesInline = project.advantages.length > 0 && project.advantages.length <= 2;
  const advantagesSection = project.advantages.length > 2;
  const advantageCount = project.advantages.length;

  // The next two projects in catalogue order (wrapping), so every page links
  // onward to different neighbours.
  const at = projects.findIndex((p) => p.slug === project.slug);
  const others = [1, 2]
    .map((k) => projects[(at + k) % projects.length])
    .filter((p, i, list) => p.slug !== project.slug && list.indexOf(p) === i);
  const availability = confirmedAvailability();

  // `hl`: the map's own labels and buttons in the page's language.
  const mapEmbed = project.mapQuery
    ? `https://www.google.com/maps?q=${encodeURIComponent(project.mapQuery)}&z=15&hl=${locale}&output=embed`
    : null;
  const mapDir = project.mapQuery
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(project.mapQuery)}`
    : null;
  const hasLocation = !!(mapEmbed || project.address || project.nearby.length > 0);

  // The apartment selector (projects with an inventory) and the cost
  // calculator (projects with a price configuration) are independent: a
  // project can be priced before its stock is published.
  const inventory = getInventory(project.slug);
  const hasSelector = !!inventory;
  const hasCalculator = pricedProjects().includes(project.slug);
  // Only a real stock tells the plan cards their floors and status. Demo
  // stock (invented units, see availability.ts) stays inside the selector, so
  // the cards keep the content's «Уточняется», as About does.
  const floorplans =
    inventory && !inventory.demo
      ? project.floorplans.map((f) => withStock(f, inventory.apartments))
      : project.floorplans;

  // ProjectNews renders nothing for a project without news; it is numbered
  // only when it is there.
  const hasNews = listNews({ project: project.slug, limit: 1 }).length > 0;

  // Section numbers follow what is actually on the page.
  const order = [
    'about',
    hasSelector && 'selector',
    advantagesSection && 'advantages',
    gallery.length > 0 && 'gallery',
    floorplans.length > 0 && 'floorplans',
    hasCalculator && 'calculator',
    hasLocation && 'location',
    hasNews && 'news',
    others.length > 0 && 'more',
  ].filter(Boolean) as string[];
  const num = (key: string) => pad(order.indexOf(key) + 1);

  // Grounds alternate over the same list: light first (the hero above is a
  // photograph), then dark green, and so on. The calculator shares the
  // plans' ground when it follows them — one band, the apartments and their
  // price — so the alternation skips it there. «Другие проекты» is always
  // light: the lead band and the footer after it are dark, and a dark «more»
  // made two screens of one dark sheet. When the section before it is light
  // too, «more» joins that band the way the calculator joins the plans.
  const tones: Record<string, Tone> = {};
  let band = 0;
  for (const key of order) {
    if (key === 'calculator' && tones.floorplans) {
      tones.calculator = tones.floorplans;
      continue;
    }
    if (key === 'more') {
      tones.more = 'light';
      continue;
    }
    tones[key] = band % 2 === 0 ? 'light' : 'canvas';
    band += 1;
  }
  const tone = (key: string): Tone => tones[key] ?? 'canvas';
  const calculatorJoinsPlans = hasCalculator && floorplans.length > 0;
  const beforeMore = order[order.indexOf('more') - 1];
  const moreJoins = !!beforeMore && tones[beforeMore] === 'light';

  // The calculator draws its own heading (eyebrow row + title). Here the
  // page's own opener stands in for its eyebrow row — «06 — Калькулятор» on
  // a hairline, like every other section — so the block gets the dictionary
  // with the eyebrow emptied, and SectionHeading leaves that row out.
  const calculatorDict = {
    ...dict,
    inventory: { ...dict.inventory, calculator: { ...dict.inventory.calculator, eyebrow: '' } },
  };

  const [statement, ...rest] = project.description;

  // Specs, plus the advantages when there are too few for their own section.
  const facts =
    project.specs.length > 0 || advantagesInline ? (
      <>
        {project.specs.length > 0 && (
          <>
            <h3 className="kicker text-muted">{d.specsTitle}</h3>
            <dl className="mt-4 border-b border-line/15">
              {project.specs.map((s) => (
                <div key={s.key} className="flex items-baseline justify-between gap-6 border-t border-line/15 py-3.5 md:py-4">
                  <dt className="text-sm text-muted">{s.label[locale]}</dt>
                  <dd className="text-right text-base text-ink">{s.value[locale]}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
        {advantagesInline && (
          <div className={cn(project.specs.length > 0 && 'mt-10')}>
            <h3 className="kicker text-muted">{d.advantagesTitle}</h3>
            <ul className="mt-4 border-b border-line/15">
              {project.advantages.map((a, i) => (
                <li key={a.icon + i} className="flex min-h-14 items-center gap-4 border-t border-line/15 py-3.5">
                  <FeatureIcon name={a.icon} strokeWidth={1.25} className="h-5 w-5 shrink-0 text-accent" />
                  <span className="flex-1 text-base text-ink">{a.label[locale]}</span>
                  {a.note && <span className="text-sm text-muted">{a.note[locale]}</span>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </>
    ) : null;

  return (
    <>
      <ProjectHero project={project} locale={locale} dict={dict} />

      {/* About: the first paragraph as a statement, specs under it, and a
          picture in the right-hand columns. */}
      <Section id="about" tone={tone('about')} spacing="sm">
        <LabelRow index={num('about')}>{d.aboutTitle}</LabelRow>
        <div className="mt-8 grid gap-12 md:mt-12 lg:grid-cols-12 lg:gap-gutter">
          <div className={aboutSrc ? 'lg:col-span-6' : 'lg:col-span-7'}>
            {statement && (
              <Reveal>
                <p className="max-w-[30ch] font-display text-display-md font-normal text-pretty text-ink">
                  {typo(statement[locale])}
                </p>
              </Reveal>
            )}
            {rest.length > 0 && (
              <div className="mt-6 space-y-4">
                {rest.map((p, i) => (
                  <Reveal key={i} delay={0.06 * (i + 1)}>
                    <p className="max-w-[58ch] text-pretty text-base leading-relaxed text-muted">{typo(p[locale])}</p>
                  </Reveal>
                ))}
              </div>
            )}
            {aboutSrc && facts && (
              <Reveal delay={0.1} className="mt-10 md:mt-12">
                {facts}
              </Reveal>
            )}
          </div>

          {aboutSrc ? (
            <div className="md:ml-auto md:w-2/3 lg:col-span-5 lg:col-start-8 lg:ml-0 lg:w-auto">
              <AboutPicture src={aboutSrc} alt={name} caption={renderCaption} frame={aboutFrame} />
            </div>
          ) : (
            facts && (
              <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
                {facts}
              </Reveal>
            )
          )}
        </div>
      </Section>

      {/* Selector: the way into the apartment selector (the complex scheme,
          what is on sale, the first step). The teaser carries its own
          display type, so the section opens on a label row, like About. */}
      {hasSelector && (
        <Section
          id="selector"
          tone={tone('selector')}
          spacing="sm"
          className="scroll-mt-[var(--header-h-compact)]"
        >
          <LabelRow index={num('selector')}>{dict.inventory.common.selectorTitle}</LabelRow>
          <div className="mt-8 md:mt-12">
            <SelectorTeaser locale={locale} dict={dict} projectSlug={project.slug} />
          </div>
          {/* Demo stock: the figures above (units on sale, prices) and the
              storeys of the scheme are invented, while About lists storeys as
              «Уточняется» — the notice every selector step carries says so
              here too, right under the figures. */}
          {inventory?.demo && (
            <Reveal delay={0.1} className="mt-10 md:mt-12">
              <DemoNotice badge={dict.inventory.common.demoBadge} text={typo(dict.inventory.common.demoNotice)} />
            </Reveal>
          )}
        </Section>
      )}

      {/* Advantages: hairline rows, a thin icon in the accent, nothing boxed. */}
      {advantagesSection && (
        <Section id="advantages" tone={tone('advantages')} spacing="sm">
          <SectionHeading index={num('advantages')} title={d.advantagesTitle} size="md" />
          <ul
            className={cn(
              'mt-8 grid grid-cols-1 border-b border-line/15 md:mt-10 md:gap-x-gutter',
              ADVANTAGE_GRID[advantageCount] ?? 'md:grid-cols-2 lg:grid-cols-4',
            )}
          >
            {project.advantages.map((a, i) => (
              <Reveal
                as="li"
                key={a.icon + i}
                delay={(i % 4) * 0.06}
                className="flex min-h-16 items-center gap-4 border-t border-line/15 py-4 md:py-5"
              >
                <FeatureIcon name={a.icon} strokeWidth={1.25} className="h-6 w-6 shrink-0 text-accent" />
                <div className="min-w-0">
                  <p className="text-pretty text-base text-ink md:text-[1.0625rem]">{a.label[locale]}</p>
                  {a.note && <p className="mt-1 text-sm text-muted">{a.note[locale]}</p>}
                </div>
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      {/* Gallery, only with two or more pictures beyond the hero and the one
          About shows. Every tile keeps its «Визуализация» caption. */}
      {gallery.length > 0 && (
        <Section id="gallery" tone={tone('gallery')} spacing="sm">
          <SectionHeading
            index={num('gallery')}
            title={d.galleryTitle}
            size="md"
            action={
              <span className="label tabular text-muted">
                {gallery.length} {dict.design.photos}
              </span>
            }
          />
          <div className="mt-8 md:mt-12">
            <Gallery
              images={gallery}
              name={name}
              caption={renderCaption}
              labels={{ close: dict.common.close, title: d.galleryTitle, prev: d.prevImage, next: d.nextImage }}
            />
          </div>
        </Section>
      )}

      {/* Floorplans, as drawings on paper plates. With a selector, the
          lead-in sends exact figures to the scheme instead of the sales desk,
          and a link under the plans leads there (the selector's first step,
          the complex scheme: every unit is reached from there). Under the
          plans, not beside the title: the note and the link stacked in the
          heading's right-hand column pushed the one-line title far below its
          index. The cards take floors and status from the stock only when it
          is real. */}
      {floorplans.length > 0 && (
        <Section id="floorplans" tone={tone('floorplans')} spacing="sm">
          <SectionHeading
            index={num('floorplans')}
            title={d.floorplansTitle}
            subtitle={hasSelector ? d.floorplansSchemeNote : d.floorplansSubtitle}
            size="md"
          />
          <div className="mt-8 md:mt-12">
            <Floorplans floorplans={floorplans} name={name} locale={locale} dict={dict} />
          </div>
          {hasSelector && (
            <Reveal className="mt-8 md:mt-10">
              <WrapLink href={routes.selector(locale, project.slug)}>{dict.inventory.common.viewOnScheme}</WrapLink>
            </Reveal>
          )}
        </Section>
      )}

      {/* Calculator: what the plans above cost — preset to this project. On
          the plans' ground right after them it opens on its hairline only
          (no top padding: the plans' bottom padding is the gap). The page's
          opener replaces the block's eyebrow row (see calculatorDict); the
          block keeps its anchor, #calculator, which sits on the section so a
          jump lands on the opener, not under it. */}
      {hasCalculator && (
        <Section
          id="calculator"
          tone={tone('calculator')}
          spacing={calculatorJoinsPlans ? 'none' : 'sm'}
          className={cn('scroll-mt-[var(--header-h-compact)]', calculatorJoinsPlans && 'pb-section-sm')}
        >
          <LabelRow index={num('calculator')} as="p">
            {dict.inventory.calculator.eyebrow}
          </LabelRow>
          <div className="mt-6 md:mt-8">
            <CostCalculator
              locale={locale}
              dict={calculatorDict}
              id="calculator-tool"
              preset={{ projectSlug: project.slug }}
            />
          </div>
        </Section>
      )}

      {/* Location. Only confirmed facts: no invented distances. The map's
          grading follows the ground (grey on light, inverted on dark). */}
      {hasLocation && (
        <Section id="location" tone={tone('location')} spacing="sm">
          <LabelRow index={num('location')}>{d.locationTitle}</LabelRow>
          <div className="mt-8 grid gap-10 md:mt-12 lg:grid-cols-12 lg:gap-gutter">
            <div className="flex flex-col lg:col-span-5">
              <Reveal>
                <p className="font-display text-display-md font-normal text-balance text-ink">{project.district[locale]}</p>
                {project.address && <p className="mt-3 text-lead text-muted">{project.address[locale]}</p>}
              </Reveal>

              {project.nearby.length > 0 && (
                <div className="mt-10">
                  <Reveal as="h3" className="kicker text-muted">
                    {d.nearbyTitle}
                  </Reveal>
                  <ul className="mt-4 border-b border-line/15">
                    {project.nearby.map((n, i) => (
                      <Reveal
                        as="li"
                        key={n.icon + i}
                        delay={i * 0.05}
                        className="flex min-h-14 items-center gap-4 border-t border-line/15 py-3.5"
                      >
                        <FeatureIcon name={n.icon} strokeWidth={1.25} className="h-5 w-5 shrink-0 text-accent" />
                        <span className="flex-1 text-base text-ink">{n.label[locale]}</span>
                        {n.distance && <span className="label tabular text-muted">{n.distance[locale]}</span>}
                      </Reveal>
                    ))}
                  </ul>
                </div>
              )}

              {mapDir && (
                <Reveal delay={0.1} className="mt-8">
                  <Button href={mapDir} variant="ghost" arrow className="min-h-11">
                    {dict.contactBlock.routeCta}
                  </Button>
                </Reveal>
              )}
            </div>

            {mapEmbed && (
              <Reveal
                delay={0.1}
                className="relative aspect-square overflow-hidden border border-line/15 bg-canvas-alt md:aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[28rem]"
              >
                <iframe
                  title={`${d.locationTitle} — ${name}`}
                  src={mapEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="map-treat absolute inset-0 h-full w-full"
                />
              </Reveal>
            )}
          </div>
        </Section>
      )}

      <ProjectNews
        locale={locale}
        dict={dict}
        projectSlug={project.slug}
        index={hasNews ? num('news') : undefined}
        tone={tone('news')}
      />

      {/* More projects: framed rows, like every project list on the site.
          Always on the light ground; on the previous section's light ground
          it opens on its hairline only (that section's bottom padding is the
          gap), like the calculator under the plans. */}
      {others.length > 0 && (
        <Section
          id="more"
          tone={tone('more')}
          spacing={moreJoins ? 'none' : 'sm'}
          className={cn(moreJoins && 'pb-section-sm')}
        >
          <SectionHeading
            index={num('more')}
            title={d.otherProjects}
            size="md"
            action={
              <Button href={routes.projects(locale)} variant="ghost" arrow className="min-h-11 self-start lg:self-auto">
                {dict.common.viewAllProjects}
              </Button>
            }
          />
          {/* One even column of framed rows — the same ProjectRow as the
              catalogue and the homepage. */}
          <ul role="list" className="mt-8 grid grid-cols-1 gap-5 md:mt-10 md:auto-rows-fr md:gap-6">
            {others.map((p, i) => (
              <li key={p.slug}>
                <ProjectRow
                  project={p}
                  locale={locale}
                  dict={dict}
                  index={i}
                  sizes={rowSizes(p.cover)}
                  availability={availability[p.slug]}
                />
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Lead — last, on the band, so it runs straight into the footer. */}
      <LeadSection locale={locale} dict={dict} projectName={name} id="lead" />
    </>
  );
}

/**
 * Section opener when the content itself carries the display type:
 *   01 О ПРОЕКТЕ ────────────────────────────────
 * The chapter number in serif italic, the name in tracked capitals: the same
 * opener as SectionHeading. The label is the section's h2; the index is
 * decoration. `as="p"` when the content brings its own h2 (the calculator's
 * title), so the outline keeps one heading per section.
 */
function LabelRow({ index, as = 'h2', children }: { index: string; as?: 'h2' | 'p'; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <Reveal as={as} className="flex shrink-0 items-baseline gap-3 text-muted">
        <span aria-hidden="true" className="font-display text-[1.25rem] italic leading-none tabular text-accent">
          {index}
        </span>
        <span className="kicker">{children}</span>
      </Reveal>
      <span aria-hidden="true" className="rule-draw h-px flex-1 bg-line/15" />
    </div>
  );
}

/**
 * The ghost button's voice — sentence case, a standing accent rule, the thin
 * arrow — for a label long enough to wrap in a narrow column ("Смотреть
 * квартиры на схеме комплекса" on a phone). The text runs inline, so the rule
 * is drawn under every line (not
 * only the block's foot) and the lines are balanced; a word joiner ties the
 * arrow to the last word, so it follows the text instead of standing at the
 * column's edge, and never starts a line alone.
 */
const WORD_JOINER = '⁠';
function WrapLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="group inline-block max-w-full py-2 text-balance text-[0.9375rem] font-medium leading-[1.8] text-ink"
    >
      <span className="link-rule pb-1">{typo(children)}</span>
      {WORD_JOINER}
      <Arrow className="ml-3 inline-block align-[-0.13em]" />
    </Link>
  );
}

/**
 * About's picture: a tall 4:5 frame that opens with the mask reveal. A zoomed
 * detail scales the photograph inside the frame, so the render caption sits
 * outside that layer (Media's own would be scaled and cropped with it). The
 * caption repeats Media's markup exactly — the small scrim plate behind the
 * words: it is the render disclosure and has to hold on a white façade or
 * pale pavement, without shading the photograph itself.
 *
 * `sizes` follows the painted width, not the frame's: a landscape source in
 * a 4:5 frame is height-bound (1.25 × aspect frame widths wide), then scaled
 * by the zoom — Block 2 at 1.6× paints ~2.75 frame widths. Frame widths:
 * the container on phones, two thirds of it on tablets, five columns at lg.
 */
function AboutPicture({
  src,
  alt,
  caption,
  frame,
  className,
}: {
  src: string;
  alt: string;
  caption?: string;
  frame: Frame;
  className?: string;
}) {
  const paint = Math.max(1, 1.25 * (frame.aspect ?? 1.5)) * (frame.zoom ?? 1);
  const vw = (frameVw: number) => `${Math.ceil(frameVw * paint)}vw`;
  return (
    <Reveal variant="mask" className={className}>
      <div className="relative overflow-hidden bg-canvas-alt" style={{ aspectRatio: '4 / 5' }}>
        <div
          className="absolute inset-0"
          style={frame.zoom ? { transform: `scale(${frame.zoom})`, transformOrigin: frame.origin } : undefined}
        >
          <Media
            src={src}
            alt={alt}
            fill
            sizes={`(max-width: 768px) ${vw(100)}, (max-width: 1024px) ${vw(66)}, ${vw(40)}`}
            position={frame.position}
          />
        </div>
        {caption && (
          <span className="label pointer-events-none absolute bottom-3 left-3 z-[2] bg-scrim/[0.72] px-2 py-1 text-white md:bottom-4 md:left-4">
            {caption}
          </span>
        )}
      </div>
    </Reveal>
  );
}
