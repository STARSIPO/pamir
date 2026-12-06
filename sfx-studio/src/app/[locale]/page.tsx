import { setRequestLocale } from 'next-intl/server';
import { Hero } from '@/components/sections/Hero';
import { Trust } from '@/components/sections/Trust';
import { Services } from '@/components/sections/Services';
import { Work } from '@/components/sections/Work';
import { Process } from '@/components/sections/Process';
import { Stack } from '@/components/sections/Stack';
import { Pricing } from '@/components/sections/Pricing';
import { Faq } from '@/components/sections/Faq';
import { Contact, Testimonials } from '@/components/sections/lazy';

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <Trust />
      <Services />
      <Work />
      <Process />
      <Stack />
      <Testimonials />
      <Pricing />
      <Faq />
      <Contact />
    </>
  );
}
