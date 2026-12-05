/**
 * Testimonials — DEMO DATA. Replace with real client reviews before launch.
 * `photo` is optional: drop a square image (≥ 160×160) into /public/testimonials
 * and set e.g. photo: '/testimonials/kristjan.jpg'. Without it, a monogram is shown.
 */
import type { L10n } from './types';

export type Testimonial = {
  name: string;
  role: L10n;
  company: string;
  country: L10n;
  flag: string;
  photo?: string;
  hue: number;
  rating: number;
  text: L10n;
};

export const testimonials: Testimonial[] = [
  {
    name: 'Kristjan Tamm',
    role: { en: 'CTO', ru: 'CTO' },
    company: 'NordPay',
    country: { en: 'Estonia', ru: 'Эстония' },
    flag: '🇪🇪',
    hue: 262,
    rating: 5,
    text: {
      en: 'SFX rebuilt our merchant portal while thousands of businesses were using it every day. The migration was invisible to customers, and our own engineers say it’s the cleanest codebase they’ve inherited.',
      ru: 'SFX пересобрали наш кабинет мерчанта, пока им каждый день пользовались тысячи компаний. Клиенты переезда даже не заметили, а наши инженеры говорят, что это самый чистый код, который им доставался.',
    },
  },
  {
    name: 'Rachel Moreno',
    role: { en: 'Co-founder', ru: 'Сооснователь' },
    company: 'FitLoop',
    country: { en: 'USA', ru: 'США' },
    flag: '🇺🇸',
    hue: 152,
    rating: 5,
    text: {
      en: 'We came with a coaching brand and a Figma moodboard. Four months later we had an app in both stores that Apple featured. Weekly demos meant there were never any surprises.',
      ru: 'Мы пришли с тренерским брендом и мудбордом в Figma. Через четыре месяца у нас было приложение в обоих сторах, которое Apple взяла в подборку. Еженедельные демо — и никаких сюрпризов.',
    },
  },
  {
    name: 'Aigerim Nurlanova',
    role: { en: 'Head of Product', ru: 'Head of Product' },
    company: 'Deliveo',
    country: { en: 'Kazakhstan', ru: 'Казахстан' },
    flag: '🇰🇿',
    hue: 199,
    rating: 5,
    text: {
      en: 'The Telegram Mini App became our biggest sales channel in three months. The team understands Telegram deeply — payments, bots, notifications — and they proposed ideas we hadn’t thought of.',
      ru: 'Telegram Mini App за три месяца стал нашим главным каналом продаж. Команда глубоко знает Telegram — платежи, боты, уведомления — и сама предлагала идеи, до которых мы не додумались.',
    },
  },
  {
    name: 'Camille Laurent',
    role: { en: 'Digital Director', ru: 'Digital-директор' },
    company: 'Atelier Noir',
    country: { en: 'France', ru: 'Франция' },
    flag: '🇫🇷',
    hue: 18,
    rating: 5,
    text: {
      en: 'Finally a store that looks as good as our campaigns. They care about typography and details as much as performance — and the numbers proved it in the first season.',
      ru: 'Наконец-то магазин, который выглядит так же хорошо, как наши кампании. Типографика и детали для них так же важны, как скорость — и цифры подтвердили это в первый же сезон.',
    },
  },
  {
    name: 'Andrei Rusu',
    role: { en: 'Operations Director', ru: 'Операционный директор' },
    company: 'MedLine Clinics',
    country: { en: 'Moldova', ru: 'Молдова' },
    flag: '🇲🇩',
    hue: 172,
    rating: 5,
    text: {
      en: 'Online booking took a huge load off our call centre. The integration with our medical system was the hardest part, and they handled it calmly and on schedule.',
      ru: 'Онлайн-запись сняла огромную нагрузку с колл-центра. Самой сложной частью была интеграция с медицинской системой — и с ней справились спокойно и в срок.',
    },
  },
  {
    name: 'Jonas Weber',
    role: { en: 'Managing Director', ru: 'Управляющий директор' },
    company: 'CargoFlow',
    country: { en: 'Germany', ru: 'Германия' },
    flag: '🇩🇪',
    hue: 222,
    rating: 5,
    text: {
      en: 'Clear estimates, honest communication and engineers who ask the right questions. We extended the contract into a dedicated team after the first release.',
      ru: 'Понятные оценки, честная коммуникация и инженеры, которые задают правильные вопросы. После первого релиза мы продлили сотрудничество в формате выделенной команды.',
    },
  },
];
