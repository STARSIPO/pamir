import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { listNews } from '@/lib/news/repository';
import { toCardData } from '@/lib/news/card';
import { routes } from '@/i18n/routing';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { NewsCard } from '@/components/news/NewsCard';
import { cn } from '@/lib/utils';

/** Two cards in halves of the container (capped at 1680px). */
const HALF = '(max-width: 767px) 92vw, (min-width: 1680px) 800px, 46vw';

/**
 * Project page — «Новости проекта». Renders nothing when the project has no news.
 * `index` is the section number; the page counts this section only when it has news.
 * `tone` is the ground the page's alternation gives it (light or dark green).
 */
export function ProjectNews({
  locale,
  dict,
  projectSlug,
  index,
  tone = 'canvas',
}: {
  locale: Locale;
  dict: Dictionary;
  projectSlug: string;
  index?: string;
  tone?: 'light' | 'canvas';
}) {
  const items = listNews({ project: projectSlug, limit: 3 });
  if (items.length === 0) return null;
  const n = dict.news;

  return (
    <Section id="news" tone={tone} spacing="sm">
      <SectionHeading
        index={index}
        title={n.home.projectTitle}
        size="md"
        action={
          <Button href={routes.news(locale)} variant="ghost" arrow className="min-h-11 self-start lg:self-auto">
            {n.common.allNews}
          </Button>
        }
      />
      {/* The grid follows the count, so no row is left two-thirds empty: one
          story is laid out wide (the featured card: photo and text side by
          side from lg), two share the row in halves, three take thirds. */}
      <ul
        role="list"
        className={cn(
          'mt-8 grid grid-cols-1 gap-x-gutter gap-y-10 md:mt-10',
          items.length === 2 && 'md:grid-cols-2',
          items.length >= 3 && 'md:grid-cols-2 lg:grid-cols-3',
        )}
      >
        {items.map((a) => (
          <li key={a.slug}>
            <NewsCard
              card={toCardData(a, locale)}
              locale={locale}
              t={n.common}
              featured={items.length === 1}
              sizes={items.length === 2 ? HALF : undefined}
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
