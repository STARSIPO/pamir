import { useTranslations } from 'next-intl';
import { Plus } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { recordsOf } from '@/lib/messages';

/**
 * Accordion on native <details>/<summary>: keyboard- and screen-reader
 * accessible out of the box, zero JavaScript, answers are always in the HTML
 * (SEO, find-in-page). `name` makes it exclusive (one open at a time) and the
 * open/close height animation is pure CSS (see `.faq-item` in globals.css).
 */
export function Faq() {
  const t = useTranslations('faq');
  const items = recordsOf(t, 'items', ['q', 'a']);

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative py-24 md:py-36 cv-auto [--cis:1280px] md:[--cis:1360px] xl:[--cis:1240px]">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading id="faq-title" index="07" eyebrow={t('eyebrow')} title={t('title')} align="stack" />
          </div>
        </div>

        <div className="border-t border-line lg:col-span-7 lg:col-start-6">
          {items.map((item, i) => (
            <details key={item.q} name="faq" open={i === 0} className="faq-item group border-b border-line">
              <summary className="flex cursor-pointer items-center justify-between gap-6 rounded-lg py-6 md:py-8">
                <h3 className="text-lg font-medium tracking-[-0.01em] text-fg-2 transition-colors group-open:text-fg group-hover:text-fg md:text-xl">
                  {item.q}
                </h3>
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line-strong text-fg-2 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:border-fg-3 group-open:rotate-45 group-open:border-accent group-open:bg-accent group-open:text-white"
                  aria-hidden="true"
                >
                  <Plus className="h-4 w-4" />
                </span>
              </summary>
              <p className="max-w-2xl pb-8 pr-12 leading-relaxed text-fg-2">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: items.map((it) => ({
              '@type': 'Question',
              name: it.q,
              acceptedAnswer: { '@type': 'Answer', text: it.a },
            })),
          }).replace(/</g, '\\u003c'),
        }}
      />
    </section>
  );
}
