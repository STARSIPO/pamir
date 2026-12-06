import type { Metadata } from 'next';
import Link from 'next/link';
import { isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { routes } from '@/i18n/routing';
import { PageHero } from '@/components/shared/PageHero';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { Arrow } from '@/components/ui/Button';
import { typo } from '@/lib/text';

/**
 * /demo — one link to the whole site: every section and the new features in
 * a sensible viewing order, for showing the site to the client or a buyer.
 * Not in the navigation, not in the sitemap, noindex (and disallowed in
 * robots.txt). The showcased project/floor/apartment are fixed demo picks.
 */
const PROJECT = 'botanic-star-2-blocks-3-4';
const BUILDING = 'b3';
const FLOOR = 7;
const APARTMENT = 'b3-47';

/**
 * Anchors of the homepage chapters (src/app/[locale]/page.tsx), in page
 * order: first screen, «Наши проекты», the apartment selector, «О компании»,
 * «Почему Pamir Construct», «Как выбрать квартиру», contact. An empty anchor
 * opens the page at the top — used for a block that has no id of its own.
 */
const HOME_ANCHORS = {
  hero: '',
  projects: '#projects',
  selector: '#selector',
  about: '#about',
  why: '#why',
  steps: '#steps',
  contact: '#contact',
} as const;

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const params = await props.params;
  const locale = (isLocale(params.locale) ? params.locale : 'ru') as Locale;
  const dict = getDictionary(locale);
  return {
    title: dict.demoHub.metaTitle,
    description: dict.demoHub.subtitle,
    robots: { index: false, follow: true },
  };
}

type ItemKey = keyof ReturnType<typeof getDictionary>['demoHub']['items'];

export default async function DemoHubPage(props: { params: Promise<{ locale: string }> }) {
  const params = await props.params;
  const locale = (isLocale(params.locale) ? params.locale : 'ru') as Locale;
  const dict = getDictionary(locale);
  const h = dict.demoHub;
  const other: Locale = locale === 'ru' ? 'ro' : 'ru';

  const home = routes.home(locale);
  const groups: { title: string; items: { key: ItemKey; href: string }[] }[] = [
    {
      title: h.sections.home,
      items: [
        { key: 'homeHero', href: home + HOME_ANCHORS.hero },
        { key: 'homeProjects', href: home + HOME_ANCHORS.projects },
        { key: 'homeSelector', href: home + HOME_ANCHORS.selector },
        { key: 'homeAbout', href: home + HOME_ANCHORS.about },
        { key: 'homeWhy', href: home + HOME_ANCHORS.why },
        { key: 'homeSteps', href: home + HOME_ANCHORS.steps },
        { key: 'homeContact', href: home + HOME_ANCHORS.contact },
      ],
    },
    {
      title: h.sections.site,
      items: [
        { key: 'catalog', href: routes.projects(locale) },
        { key: 'project', href: routes.project(locale, PROJECT) },
        { key: 'company', href: routes.company(locale) },
        { key: 'services', href: routes.services(locale) },
        { key: 'faq', href: routes.faq(locale) },
        { key: 'contacts', href: routes.contacts(locale) },
        { key: 'news', href: routes.news(locale) },
      ],
    },
    {
      title: h.sections.selector,
      items: [
        { key: 'selector', href: routes.selector(locale, PROJECT) },
        { key: 'building', href: routes.building(locale, PROJECT, BUILDING) },
        { key: 'floor', href: routes.floor(locale, PROJECT, BUILDING, FLOOR) },
        { key: 'apartment', href: routes.apartment(locale, PROJECT, APARTMENT) },
      ],
    },
    {
      title: h.sections.tools,
      items: [
        // The apartment page always carries the calculator (preset to it).
        { key: 'calculator', href: `${routes.apartment(locale, PROJECT, APARTMENT)}#calculator` },
        { key: 'recommend', href: `${routes.selector(locale, PROJECT)}#recommend` },
      ],
    },
    {
      title: h.sections.variants,
      items: [
        { key: 'themeCurrent', href: `${home}?theme=reset` },
        { key: 'themeGreen', href: `${home}?theme=green` },
        { key: 'themeDark', href: `${home}?theme=dark` },
        { key: 'themeWarm', href: `${home}?theme=warm` },
        { key: 'themeStone', href: `${home}?theme=stone` },
        { key: 'otherLocale', href: `/${other}/demo` },
      ],
    },
  ];

  let n = 0;
  return (
    <>
      <PageHero eyebrow={h.eyebrow} title={h.title} subtitle={h.subtitle} />
      <Section tone="light" spacing="none" className="pb-section pt-10 md:pt-14">
        <div className="flex flex-col gap-section-sm">
          {groups.map((g) => (
            <div key={g.title}>
              <div className="flex items-center gap-4">
                <h2 className="kicker shrink-0 text-muted">{g.title}</h2>
                <span aria-hidden="true" className="h-px flex-1 bg-line/15" />
              </div>
              <ul role="list" className="mt-6 grid grid-cols-1 gap-4 md:mt-8 md:grid-cols-2 md:gap-6">
                {g.items.map((it) => {
                  n += 1;
                  const item = h.items[it.key];
                  return (
                    <li key={it.key}>
                      <Reveal className="h-full">
                        <Link
                          href={it.href}
                          className="group flex h-full min-h-[8.5rem] flex-col justify-between gap-6 border border-line/15 bg-surface p-6 transition-colors duration-500 ease-premium hover:border-accent/60 focus-visible:border-accent md:p-8"
                        >
                          <span className="flex items-start justify-between gap-6">
                            <span className="font-display text-display-sm font-normal text-ink">{item.title}</span>
                            <span aria-hidden="true" className="font-display text-[1.25rem] italic leading-none tabular text-accent">
                              {String(n).padStart(2, '0')}
                            </span>
                          </span>
                          <span className="flex items-end justify-between gap-6">
                            <span className="max-w-[46ch] text-pretty text-sm leading-relaxed text-muted md:text-base">
                              {typo(item.text)}
                            </span>
                            <Arrow className="mb-1.5 text-ink" />
                          </span>
                        </Link>
                      </Reveal>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
