import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import type { NewsCardData } from '@/lib/news/card';
import { routes } from '@/i18n/routing';
import { formatNewsDate } from '@/lib/news/format';
import { typo } from '@/lib/text';
import { cn } from '@/lib/utils';
import { Media } from '@/components/ui/Media';
import { ArrowLabel } from '@/components/ui/Button';

/**
 * News card: image, date · category, title, a short description and
 * «Подробнее →». No frame and no shadow — the photo zooms ~3% slowly on hover
 * and the arrow moves; the card itself never jumps.
 *
 * `featured` lays the card out large (photo 7 cols, text 5, from lg) for the
 * newest story on /news. Below lg it stacks like every other card.
 *
 * The link is named by the title alone (aria-labelledby) and described by the
 * date · category line: left to itself it would read out the render caption,
 * the meta line, the title and the whole description.
 *
 * Takes card data (toCardData) and the news.common slice, never the whole
 * article or dictionary — the list renders it in a client component.
 */
export function NewsCard({
  card,
  locale,
  t,
  priority = false,
  sizes = '(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 30vw',
  headingLevel = 'h3',
  featured = false,
}: {
  card: NewsCardData;
  locale: Locale;
  t: Dictionary['news']['common'];
  priority?: boolean;
  sizes?: string;
  headingLevel?: 'h2' | 'h3';
  featured?: boolean;
}) {
  const Heading = headingLevel;
  const caption = card.cover.kind === 'render' ? t.render : card.cover.kind === 'illustration' ? t.illustration : undefined;
  const titleId = `news-${card.slug}-title`;
  const metaId = `news-${card.slug}-meta`;

  return (
    <Link
      href={routes.newsArticle(locale, card.slug)}
      aria-labelledby={titleId}
      aria-describedby={metaId}
      className={cn('group block', featured && 'lg:grid lg:grid-cols-12 lg:items-end lg:gap-gutter')}
    >
      <div className={cn(featured && 'lg:col-span-7')}>
        <Media
          src={card.cover.src}
          alt=""
          aspect={featured ? '16 / 10' : '4 / 3'}
          // 7 of 12 columns, capped by the 1680px container.
          sizes={featured ? '(max-width: 1023px) 92vw, (min-width: 1680px) 900px, 56vw' : sizes}
          priority={priority}
          caption={caption}
          label={card.title}
          zoom
        />
      </div>
      <div className={cn('mt-6', featured && 'lg:col-span-5 lg:mt-0 lg:pb-2')}>
        <p id={metaId} className="label flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
          <time dateTime={card.date}>{formatNewsDate(card.date, locale)}</time>
          <span aria-hidden="true">·</span>
          <span>{t.categories[card.category]}</span>
          {card.demo && (
            // As DemoNotice: ink text, the accent only in a small square.
            <span className="inline-flex items-center text-ink">
              <span aria-hidden="true" className="mr-2 inline-block h-1.5 w-1.5 shrink-0 bg-accent" />
              {t.demoBadge}
            </span>
          )}
        </p>
        <Heading
          id={titleId}
          className={cn(
            'mt-4 font-display font-normal text-balance text-ink',
            // Featured: a step above the other cards, a step below the page H1.
            featured ? 'text-display-md' : 'text-display-sm',
          )}
        >
          {typo(card.title)}
        </Heading>
        <p className={cn('mt-4 text-pretty leading-relaxed text-muted', featured ? 'text-base lg:text-lead' : 'line-clamp-3 text-[0.9375rem]')}>
          {typo(card.description)}
        </p>
        <ArrowLabel className="mt-6 text-ink">{featured ? t.readMoreLong : t.readMore}</ArrowLabel>
      </div>
    </Link>
  );
}
