/**
 * Single source of truth for studio facts & contacts.
 * Replace the placeholder values below with the real ones before launch.
 */
export const site = {
  name: 'SFX Studio',
  legalName: 'SFX Coding Studio',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://sfxstudio.dev').replace(/\/$/, ''),
  email: 'hello@sfxstudio.dev',
  telegram: 'sfxstudio', // username without @
  whatsapp: '37360000000', // international format, digits only
  phoneDisplay: '+373 60 000 000',
  address: {
    street: 'Chișinău',
    city: 'Chișinău',
    country: 'Moldova',
    countryCode: 'MD',
  },
  socials: {
    github: 'https://github.com/sfxstudio',
    instagram: 'https://instagram.com/sfxstudio',
    behance: 'https://www.behance.net/sfxstudio',
    dribbble: 'https://dribbble.com/sfxstudio',
    x: 'https://x.com/sfxstudio',
  },
  foundingYear: 2018,
  stats: {
    projects: 140,
    years: 8,
    countries: 21,
    rating: 4.9,
  },
} as const;

export const telegramUrl = `https://t.me/${site.telegram}`;
export const whatsappUrl = `https://wa.me/${site.whatsapp}`;
export const mailtoUrl = `mailto:${site.email}`;
