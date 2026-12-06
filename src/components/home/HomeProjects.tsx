import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import type { Project } from '@/content/types';
import { projects, summarySpecs } from '@/content/projects';
import { routes } from '@/i18n/routing';
import { getInventory } from '@/lib/inventory/repository';
import { typo, typesetName } from '@/lib/text';
import { cn } from '@/lib/utils';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { Media } from '@/components/ui/Media';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ViewCursor } from '@/components/ui/ViewCursor';
import { ArrowLabel, Button } from '@/components/ui/Button';

/** How many projects the homepage shows; the catalogue has the rest. */
const LIMIT = 4;

/**
 * The homepage selection, by data: projects under construction first (in
 * catalogue order, featured first), then completed ones — real photographs of
 * finished buildings before renders, since they are the proof that the
 * company builds what it shows.
 */
export function homeProjects(): Project[] {
  const current = projects
    .filter((p) => p.status === 'construction')
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  const completed = projects
    .filter((p) => p.status === 'completed')
    .sort((a, b) => Number(b.coverKind === 'photo') - Number(a.coverKind === 'photo'));
  return [...current, ...completed].slice(0, LIMIT);
}

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * 01 — «Наши проекты» as a stack of full-screen plates.
 *
 * From lg every project is one plate at least the height of the screen,
 * pinned under the header (position: sticky); the next plate slides up over
 * it, so the portfolio is leafed through like a folio of drawings. Pinning
 * also needs a screen tall enough for the whole plate: a pinned plate taller
 * than the space under the header would hide its own bottom (on phones, and
 * on 1366×768-class laptops the actions), so there the plates are ordinary
 * blocks in the flow that grow with their text.
 *
 *   ┌──────────────────────────────────────┐  01 / 04
 *   │                                      │  ■ В строительстве · Ботаника
 *   │   picture (parallax, «Смотреть»)     │  Botanic Star 2 —
 *   │                                      │  блоки 3 и 4
 *   │                                      │  excerpt · specs
 *   └──────────────────────────────────────┘  Подробнее →  [ВЫБРАТЬ КВАРТИРУ]
 *
 * The name is the link to the project (the picture repeats it for the
 * pointer, out of the tab order); a project with an apartment selector gets
 * its own «Выбрать квартиру» button.
 */
export function HomeProjects({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const list = homeProjects();
  if (list.length === 0) return null;

  return (
    <section id="projects" className="relative bg-canvas text-ink">
      <div className="container pt-section">
        <SectionHeading
          index="01"
          eyebrow={dict.design.home.projectsEyebrow}
          title={dict.featured.title}
          subtitle={dict.featured.subtitle}
          action={
            <Button href={routes.projects(locale)} variant="ghost" arrow>
              {dict.featured.cta}
            </Button>
          }
        />
      </div>

      <ol role="list" className="mt-12 md:mt-20">
        {list.map((project, i) => (
          <li
            key={project.slug}
            className={cn(
              // 840px: the tallest plate (Botanic Star 2, 770–790px of text at
              // 1024–1920 wide) still shows its actions under the 68px header.
              'lg:top-[var(--header-h-compact)] lg:[@media(min-height:840px)]:sticky',
              i % 2 === 0 ? 'bg-canvas' : 'bg-canvas-alt',
              // The plate's upper edge casts a soft shadow on the one it covers.
              i > 0 && 'lg:shadow-[0_-36px_70px_-28px_rgb(var(--scrim)/0.6)]',
            )}
          >
            <ProjectPlate project={project} locale={locale} dict={dict} index={i} total={list.length} />
          </li>
        ))}
      </ol>
    </section>
  );
}

function ProjectPlate({
  project,
  locale,
  dict,
  index,
  total,
}: {
  project: Project;
  locale: Locale;
  dict: Dictionary;
  index: number;
  total: number;
}) {
  const name = project.name[locale];
  const href = routes.project(locale, project.slug);
  const titleId = `home-project-${project.slug}`;
  const specs = summarySpecs(project, 3);
  const selector = getInventory(project.slug) ? routes.selector(locale, project.slug) : null;
  const status = project.status === 'construction' ? dict.common.status.construction : dict.common.status.completed;

  return (
    <article
      aria-labelledby={titleId}
      className="container grid gap-y-8 border-t border-line/10 py-10 md:py-14 lg:min-h-[max(620px,calc(100svh-var(--header-h-compact)))] lg:grid-cols-12 lg:gap-x-gutter lg:py-10"
    >
      {/* Picture: a second way to the project for the pointer only. */}
      <ViewCursor label={dict.design.home.viewCursor} className="lg:col-span-7 lg:h-full">
        <Link href={href} tabIndex={-1} aria-hidden="true" className="group block h-full">
          <div className="parallax relative aspect-[4/3] overflow-hidden md:aspect-[16/10] lg:aspect-auto lg:h-full">
            <Media
              src={project.cover}
              alt=""
              fill
              label={name}
              seed={index}
              position={project.coverPosition}
              caption={project.coverKind === 'render' ? dict.design.render : undefined}
              sizes="(max-width: 1023px) 100vw, 58vw"
              zoom
            />
          </div>
        </Link>
      </ViewCursor>

      <div className="flex flex-col lg:col-span-4 lg:col-start-9 lg:h-full lg:py-2">
        <Reveal className="flex items-baseline justify-between gap-4">
          <span className="font-display text-[1.5rem] italic leading-none tabular text-accent">
            {pad(index + 1)}
            <span className="text-muted"> / {pad(total)}</span>
          </span>
          <span className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1 text-muted">
            <StatusBadge status={project.status} label={status} />
            <span aria-hidden="true">·</span>
            <span className="label">{project.district[locale]}</span>
          </span>
        </Reveal>

        {/* The name, the facts and the actions sit together on the
            picture's bottom edge; only the number and status stay on top. */}
        <div className="mt-8 lg:mt-auto">
          <Reveal delay={0.06}>
            <h3 id={titleId} className="font-display text-display-lg font-normal text-balance text-ink">
              <Link href={href} className="transition-colors duration-500 ease-premium hover:text-accent">
                {typesetName(name)}
              </Link>
            </h3>
            {project.address && <p className="label mt-4 text-muted">{project.address[locale]}</p>}
            <p className="mt-5 max-w-[42ch] text-pretty text-base leading-relaxed text-muted md:text-[1.0625rem]">
              {typo(project.excerpt[locale])}
            </p>
          </Reveal>

          <Reveal delay={0.12} className="mt-8">
            {specs.length > 0 && (
              <dl className="border-b border-line/15">
                {specs.map((s) => (
                  <div key={s.key} className="flex items-baseline justify-between gap-6 border-t border-line/15 py-3">
                    <dt className="text-sm text-muted">{s.label[locale]}</dt>
                    <dd className="text-right text-[0.9375rem] text-ink">{s.value[locale]}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              {selector && (
                <Button href={selector} variant="primary" arrow>
                  {dict.inventory.common.cta}
                </Button>
              )}
              <Link href={href} className="group inline-flex min-h-11 items-center text-ink" aria-describedby={titleId}>
                <ArrowLabel>{dict.featured.more}</ArrowLabel>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </article>
  );
}
