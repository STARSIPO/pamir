import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import type { Project } from '@/content/types';
import { summarySpecs } from '@/content/projects';
import { routes } from '@/i18n/routing';
import { typo, typesetName } from '@/lib/text';
import { formatEUR } from '@/lib/pricing/engine';
import { Media } from '@/components/ui/Media';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ArrowLabel } from '@/components/ui/Button';
import { ViewCursor } from '@/components/ui/ViewCursor';

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Intrinsic size (px) of each cover in /public, as scripts/process-photos.mjs
 * prints it. Covers are cropped into their frames with object-cover, so a
 * landscape photo in a narrower frame renders wider than the frame. `sizes`
 * asks for that rendered width, or the browser picks a file that is too
 * small and upscales it. Update an entry when a cover is re-cut.
 */
const COVER_SIZE: Record<string, readonly [w: number, h: number]> = {
  '/photos/projects/botanic-star-2-blocks-3-4/cover-v2.jpg': [1300, 1074],
  '/photos/projects/eco-house/cover.jpg': [1000, 1161],
  '/photos/projects/botanic-star-2-block-2/cover.jpg': [1400, 1018],
  '/photos/projects/botanic-star-2-block-1/cover.jpg': [2000, 924],
  '/photos/projects/botanic-star/cover.jpg': [1200, 1803],
  '/photos/projects/botanic-park/cover-v2.jpg': [1800, 1059],
};

/** Frame shapes: 4:3 on phones; from md about 1.3:1 (5 of 12 columns × the row height). */
const PHONE_FRAME = 4 / 3;
const ROW_FRAME = 1.3;

/** `sizes` for a row photo: the width the cropped cover is drawn at. */
export function rowSizes(cover?: string): string {
  const px = cover ? COVER_SIZE[cover] : undefined;
  const aspect = px ? px[0] / px[1] : 16 / 9;
  const k = (frame: number) => Math.max(1, aspect / frame);
  // 5/12 of the container: ≈ 39vw, capped at the 1680px measure.
  return [
    `(min-width: 1680px) ${Math.ceil(650 * k(ROW_FRAME))}px`,
    `(min-width: 768px) ${Math.ceil(40 * k(ROW_FRAME))}vw`,
    `${Math.ceil(92 * k(PHONE_FRAME))}vw`,
  ].join(', ');
}

/**
 * Stock line for projects that have an apartment selector.
 *
 * Shown only when `confirmed` is true — figures from a published, real
 * stock. The selector currently runs on demo data (units and prices are
 * invented and labelled as such inside the selector), and a catalogue row has
 * no room for that disclosure, so unconfirmed figures never reach a row:
 * callers that pass catalogueAvailability() as is show nothing.
 */
export interface RowAvailability {
  available: number;
  priceFrom: number | null;
  confirmed?: boolean;
}

/**
 * One project in the catalogue: a framed row with a place of its own.
 *
 *   ┌───────────────────────┬──────────────────────────────────────────┐
 *   │                       │ ■ В строительстве · Ботаника           01  │
 *   │   photo, 4:3 crop     │ Botanic Star 2 — блоки 3 и 4               │
 *   │                       │ excerpt                                   │
 *   │                       │ Класс ─ Отопление ─ Парковка               │
 *   │                       │                    Подробнее о проекте →  │
 *   └───────────────────────┴──────────────────────────────────────────┘
 *
 * Every photo is cropped to the same frame, so the column reads as one even
 * list. The whole frame is the link; hover turns the hairline to the accent
 * and slowly zooms the photo, and a fine pointer gets the «Смотреть» bubble
 * over it. The row's place in the list stands top right in serif italic.
 * Phones stack photo over text inside the same frame.
 * Colours are theme roles only, so the row reads on the light catalogue
 * ground and on the dark-green sections alike.
 */
export function ProjectRow({
  project,
  locale,
  dict,
  index,
  sizes,
  priority = false,
  availability,
}: {
  project: Project;
  locale: Locale;
  dict: Dictionary;
  /** Position in the list: seeds the placeholder when a cover is missing. */
  index: number;
  sizes: string;
  priority?: boolean;
  availability?: RowAvailability;
}) {
  const name = project.name[locale];
  const statusLabel =
    project.status === 'construction' ? dict.common.status.construction : dict.common.status.completed;
  const specs = summarySpecs(project, 3);
  const caption = project.coverKind === 'render' ? dict.design.render : undefined;
  const common = dict.inventory.common;
  const stock = availability?.confirmed ? availability : undefined;

  return (
    <Link
      href={routes.project(locale, project.slug)}
      className="group grid h-full border border-line/15 transition-colors duration-300 ease-premium hover:border-accent focus-visible:border-accent md:grid-cols-12"
    >
      {/* Phones: a 4:3 frame. From md the photo fills the row's height, so
          every row is one even rectangle whatever the text length. */}
      <ViewCursor
        label={dict.design.home.viewCursor}
        className="aspect-[4/3] overflow-hidden md:col-span-5 md:aspect-auto md:min-h-full"
      >
        <Media
          src={project.cover}
          alt=""
          fill
          position={project.coverPosition}
          sizes={sizes}
          priority={priority}
          caption={caption}
          label={name}
          seed={index}
          zoom
        />
      </ViewCursor>

      <div className="flex flex-col gap-6 p-6 sm:p-8 md:col-span-7 md:min-h-[clamp(18rem,26vw,24rem)] lg:p-10">
        <div className="flex items-start justify-between gap-6">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <StatusBadge status={project.status} label={statusLabel} className="text-ink" />
            <span aria-hidden="true" className="label text-muted">
              ·
            </span>
            <span className="label text-muted">{project.district[locale]}</span>
          </p>
          <span aria-hidden="true" className="-mt-1 font-display text-[1.75rem] italic leading-none tabular text-accent">
            {pad(index + 1)}
          </span>
        </div>

        <div>
          <h3 className="font-display text-display-lg font-normal text-balance text-ink">{typesetName(name)}</h3>
          <p className="mt-3 max-w-[54ch] text-pretty text-base leading-relaxed text-muted">
            {typo(project.excerpt[locale])}
          </p>
        </div>

        {specs.length > 0 && (
          <dl className="grid grid-cols-1 border-t border-line/15 sm:grid-cols-3">
            {specs.map((s) => (
              <div
                key={s.key}
                className="flex items-baseline justify-between gap-4 border-b border-line/15 py-3 sm:block sm:border-b-0 sm:py-4 sm:pr-4"
              >
                <dt className="kicker text-muted">{s.label[locale]}</dt>
                <dd className="text-[0.9375rem] text-ink sm:mt-2">{s.value[locale]}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          {stock ? (
            <p className="label flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
              <span>
                {common.available} <span className="tabular text-ink">{stock.available}</span>
              </span>
              {stock.priceFrom !== null && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    {common.from} <span className="tabular text-ink">{formatEUR(stock.priceFrom, locale)}</span>
                  </span>
                </>
              )}
            </p>
          ) : (
            <span aria-hidden="true" />
          )}
          <ArrowLabel className="text-[0.9375rem] normal-case tracking-normal text-ink">
            {dict.projectsPage.cardCta}
          </ArrowLabel>
        </div>
      </div>
    </Link>
  );
}
