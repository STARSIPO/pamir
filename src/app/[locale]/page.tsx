import { isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { Hero } from '@/components/home/Hero';
import { ProjectMarquee } from '@/components/home/ProjectMarquee';
import { HomeProjects } from '@/components/home/HomeProjects';
import { HomeSelector } from '@/components/home/HomeSelector';
import { HomeAbout } from '@/components/home/HomeAbout';
import { HomeWhy } from '@/components/home/HomeWhy';
import { Steps } from '@/components/home/Steps';
import { LeadSection } from '@/components/home/LeadSection';

/**
 * Homepage — the premium redesign (2026-12). Six numbered chapters after the
 * first screen, deep green and ivory paper in turn.
 *
 * The order keeps the client brief of 2026-10-31: the projects straight after
 * the first screen, then the company and why it is chosen, the three steps,
 * the contact block. The interactive selector follows the projects, since it
 * is the way into them. News stays off the homepage (the footer links it).
 *
 *   Hero          full-bleed render, the title rising out of its mask
 *   Marquee       the complexes' names, a slow serif band (decorative)
 *   01 Projects   full-screen plates that stack as the page scrolls
 *   02 Selector   the interactive apartment selector, on paper
 *   03 About      a scroll-lit statement, the company's figures
 *   04 Why        pinned heading and picture, the reasons scroll past
 *   05 Steps      «Как выбрать квартиру», on paper
 *   06 Contact    LeadSection, #contact — the hero's «Связаться» lands here
 */
export default async function HomePage(props: { params: Promise<{ locale: string }> }) {
  const params = await props.params;
  const locale = (isLocale(params.locale) ? params.locale : 'ru') as Locale;
  const dict = getDictionary(locale);

  return (
    <>
      <Hero locale={locale} dict={dict} />
      <ProjectMarquee />
      <HomeProjects locale={locale} dict={dict} />
      <HomeSelector locale={locale} dict={dict} />
      <HomeAbout locale={locale} dict={dict} />
      <HomeWhy locale={locale} dict={dict} />
      <Steps locale={locale} dict={dict} />
      <LeadSection locale={locale} dict={dict} id="contact" index="06" />
    </>
  );
}
