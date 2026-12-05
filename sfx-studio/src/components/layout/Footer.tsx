import { useTranslations } from 'next-intl';
import { Mail, MapPin } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Logo } from '@/components/brand/Logo';
import { BrandIcon } from '@/components/ui/BrandIcon';
import { site, telegramUrl, whatsappUrl, mailtoUrl } from '@/lib/site';
import { SectionLink } from './SectionLink';
import { BackToTop } from './BackToTop';
import { NAV_ITEMS } from './nav';

const SOCIALS = [
  { name: 'GitHub', href: site.socials.github, icon: 'github' },
  { name: 'Instagram', href: site.socials.instagram, icon: 'instagram' },
  { name: 'Behance', href: site.socials.behance, icon: 'behance' },
  { name: 'Dribbble', href: site.socials.dribbble, icon: 'dribbble' },
  { name: 'X', href: site.socials.x, icon: 'x' },
] as const;

export function Footer() {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');
  const year = new Date().getFullYear();

  return (
    <footer className="cv-auto relative overflow-hidden border-t border-line [--cis:1110px] md:[--cis:1180px] xl:[--cis:770px]">
      <div
        className="glow pointer-events-none absolute -bottom-[calc(50%+150px)] left-1/2 h-[900px] w-[1500px] -translate-x-1/2 [--glow:rgb(112_80_255/0.24)]"
        aria-hidden="true"
      />
      <div className="container-x relative pt-20 pb-10 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-fg-2">{t('tagline')}</p>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label={t('social')}>
              {SOCIALS.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="glass grid h-11 w-11 place-items-center rounded-full text-fg-2 transition-colors hover:border-line-strong hover:text-fg"
                  >
                    <BrandIcon name={s.icon} className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label={t('navigation')} className="lg:col-span-3">
            <h2 className="eyebrow mb-6">{t('navigation')}</h2>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item}>
                  <SectionLink section={item} className="text-fg-2 transition-colors hover:text-fg">
                    {nav(item)}
                  </SectionLink>
                </li>
              ))}
              <li>
                <SectionLink section="contact" className="text-fg-2 transition-colors hover:text-fg">
                  {nav('contact')}
                </SectionLink>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="eyebrow mb-6">{t('contacts')}</h2>
            <ul className="space-y-4">
              <li>
                <a href={mailtoUrl} className="group inline-flex items-center gap-3 text-fg-2 transition-colors hover:text-fg">
                  <Mail className="h-4 w-4 text-accent-2" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li>
                <a href={telegramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-fg-2 transition-colors hover:text-fg">
                  <BrandIcon name="telegram" className="h-4 w-4 text-accent-2" />
                  Telegram · @{site.telegram}
                </a>
              </li>
              <li>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-fg-2 transition-colors hover:text-fg">
                  <BrandIcon name="whatsapp" className="h-4 w-4 text-accent-2" />
                  WhatsApp · {site.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3 text-fg-2">
                <MapPin className="h-4 w-4 text-accent-2" aria-hidden="true" />
                <address className="not-italic">{t('address')}</address>
              </li>
            </ul>
          </div>
        </div>

        <p
          className="mt-20 select-none whitespace-nowrap bg-gradient-to-b from-white/[0.14] to-white/0 bg-clip-text pb-[0.06em] font-display text-[12.2vw] leading-[0.9] font-medium tracking-[-0.06em] text-transparent md:mt-28 3xl:text-[204px]"
          aria-hidden="true"
        >
          SFX Studio
        </p>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-8 text-sm text-fg-3 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.legalName}. {t('rights')}
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" prefetch={false} className="transition-colors hover:text-fg">
              {t('privacy')}
            </Link>
            <BackToTop label={t('back')} />
          </div>
        </div>
      </div>
    </footer>
  );
}
