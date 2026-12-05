/**
 * Portfolio cases — DEMO DATA.
 * Replace with real projects: edit this array, the site (home grid, case pages,
 * sitemap) updates automatically. `cover` drives the generated artwork; set
 * `image` to a file in /public to use a real screenshot instead.
 */
import type { L10n } from './types';

export type CoverKind = 'dashboard' | 'mobile' | 'telegram' | 'commerce' | 'booking' | 'analytics';

export type Case = {
  slug: string;
  client: string;
  year: number;
  country: L10n;
  industry: L10n;
  title: L10n;
  summary: L10n;
  services: L10n[];
  stack: string[];
  /** Brand hue of the generated cover (0–360). */
  hue: number;
  cover: CoverKind;
  image?: string;
  duration: L10n;
  team: L10n;
  metrics: { value: string; label: L10n }[];
  challenge: L10n;
  solution: L10n;
  solutionPoints: L10n[];
  result: L10n;
  quote?: { text: L10n; author: string; role: L10n };
};

export const cases: Case[] = [
  {
    slug: 'nordpay',
    client: 'NordPay',
    year: 2026,
    country: { en: 'Estonia', ru: 'Эстония' },
    industry: { en: 'Fintech', ru: 'Финтех' },
    title: {
      en: 'A merchant dashboard that processes €40M a month',
      ru: 'Кабинет мерчанта, через который проходит €40 млн в месяц',
    },
    summary: {
      en: 'Rebuilt the payment provider’s merchant portal from a legacy monolith into a fast, real-time web app.',
      ru: 'Переписали кабинет мерчанта платёжного провайдера: из устаревшего монолита — в быстрое веб-приложение с данными в реальном времени.',
    },
    services: [
      { en: 'Web app', ru: 'Веб-приложение' },
      { en: 'UI/UX', ru: 'UI/UX' },
      { en: 'Backend & API', ru: 'Backend и API' },
    ],
    stack: ['Next.js', 'TypeScript', 'NestJS', 'PostgreSQL', 'Redis'],
    hue: 262,
    cover: 'dashboard',
    duration: { en: '5 months', ru: '5 месяцев' },
    team: { en: '6 people', ru: '6 человек' },
    metrics: [
      { value: '3.4×', label: { en: 'faster page loads', ru: 'быстрее загрузка страниц' } },
      { value: '−38%', label: { en: 'support tickets', ru: 'обращений в поддержку' } },
      { value: '99.98%', label: { en: 'uptime since launch', ru: 'аптайм с запуска' } },
    ],
    challenge: {
      en: 'NordPay’s merchants were running their businesses on a ten-year-old PHP portal. Reports took up to 40 seconds to load, payouts had no live status, and every new feature took weeks because of tightly coupled code. The team needed a modern product without pausing a platform that moves money 24/7.',
      ru: 'Мерчанты NordPay вели бизнес в PHP-кабинете десятилетней давности. Отчёты грузились до 40 секунд, у выплат не было живого статуса, а каждая новая функция занимала недели из-за связанного кода. Нужен был современный продукт — без остановки платформы, через которую круглосуточно идут деньги.',
    },
    solution: {
      en: 'We ran a two-week discovery with merchants and support, then shipped the new portal module by module behind feature flags, migrating users gradually.',
      ru: 'Провели двухнедельный discovery с мерчантами и поддержкой, затем выпускали новый кабинет по модулям за feature-флагами и переводили пользователей постепенно.',
    },
    solutionPoints: [
      { en: 'Design system with 120+ components and dark/light themes', ru: 'Дизайн-система на 120+ компонентов со светлой и тёмной темой' },
      { en: 'Live transaction feed over WebSockets with Redis pub/sub', ru: 'Живая лента транзакций на WebSocket и Redis pub/sub' },
      { en: 'Report engine on PostgreSQL materialized views — results in under a second', ru: 'Движок отчётов на материализованных представлениях PostgreSQL — ответ быстрее секунды' },
      { en: 'Role-based access, 2FA and a full audit log for compliance', ru: 'Ролевой доступ, 2FA и полный аудит-лог для комплаенса' },
    ],
    result: {
      en: 'All 3,200 merchants were migrated without downtime. Reports now open instantly, payout questions to support dropped by more than a third, and the in-house team ships new features every week on top of our codebase.',
      ru: 'Все 3 200 мерчантов переехали без простоя. Отчёты открываются мгновенно, вопросов о выплатах в поддержку стало на треть меньше, а внутренняя команда клиента выпускает фичи каждую неделю на нашей кодовой базе.',
    },
    quote: {
      text: {
        en: 'They rebuilt the heart of our product while it was beating. Not a single minute of downtime.',
        ru: 'Они пересобрали сердце нашего продукта, пока оно билось. Ни одной минуты простоя.',
      },
      author: 'Kristjan Tamm',
      role: { en: 'CTO, NordPay', ru: 'CTO, NordPay' },
    },
  },
  {
    slug: 'fitloop',
    client: 'FitLoop',
    year: 2025,
    country: { en: 'United States', ru: 'США' },
    industry: { en: 'Health & Fitness', ru: 'Здоровье и фитнес' },
    title: {
      en: 'A fitness app that reached 120k downloads in six months',
      ru: 'Фитнес-приложение со 120 тыс. загрузок за полгода',
    },
    summary: {
      en: 'iOS and Android app with personalised workout plans, Apple Health / Google Fit sync and in-app subscriptions.',
      ru: 'Приложение для iOS и Android с персональными тренировками, синхронизацией Apple Health / Google Fit и подписками.',
    },
    services: [
      { en: 'Mobile app', ru: 'Мобильное приложение' },
      { en: 'UI/UX', ru: 'UI/UX' },
      { en: 'Backend & API', ru: 'Backend и API' },
    ],
    stack: ['React Native', 'TypeScript', 'Node.js', 'MongoDB', 'RevenueCat'],
    hue: 152,
    cover: 'mobile',
    duration: { en: '4 months to MVP', ru: '4 месяца до MVP' },
    team: { en: '5 people', ru: '5 человек' },
    metrics: [
      { value: '120k', label: { en: 'downloads in 6 months', ru: 'загрузок за 6 месяцев' } },
      { value: '4.8★', label: { en: 'App Store rating', ru: 'рейтинг в App Store' } },
      { value: '11%', label: { en: 'trial-to-paid conversion', ru: 'конверсия из триала в оплату' } },
    ],
    challenge: {
      en: 'The founders had a strong coaching brand on Instagram but no product. They needed a polished app on both stores fast enough to launch alongside a planned marketing campaign — with subscriptions working from day one.',
      ru: 'У основателей был сильный тренерский бренд в Instagram, но не было продукта. Нужно было быстро выпустить качественное приложение в оба стора к запланированной рекламной кампании — с работающими подписками с первого дня.',
    },
    solution: {
      en: 'One cross-platform codebase, a tight design sprint and weekly TestFlight builds so the founders could test real workouts with their community before launch.',
      ru: 'Одна кроссплатформенная кодовая база, плотный дизайн-спринт и еженедельные сборки в TestFlight, чтобы основатели тестировали реальные тренировки с аудиторией ещё до запуска.',
    },
    solutionPoints: [
      { en: 'Adaptive training plans generated from a short onboarding quiz', ru: 'Адаптивные планы тренировок по короткому онбординг-квизу' },
      { en: 'Offline-first video player with downloadable workouts', ru: 'Видеоплеер с офлайн-режимом и скачиваемыми тренировками' },
      { en: 'Subscriptions, trials and paywall A/B tests via RevenueCat', ru: 'Подписки, триалы и A/B-тесты пейволла через RevenueCat' },
      { en: 'Admin panel for coaches to publish programs without developers', ru: 'Админка для тренеров — публикация программ без разработчиков' },
    ],
    result: {
      en: 'The app launched on schedule, was featured in the App Store “Apps We Love” collection in two regions and crossed 120,000 downloads within six months, with an 11% trial-to-paid conversion.',
      ru: 'Приложение вышло точно в срок, попало в подборку App Store «Apps We Love» в двух регионах и за полгода преодолело 120 000 загрузок при конверсии из триала в оплату 11%.',
    },
  },
  {
    slug: 'deliveo',
    client: 'Deliveo',
    year: 2026,
    country: { en: 'Kazakhstan', ru: 'Казахстан' },
    industry: { en: 'Food delivery', ru: 'Доставка еды' },
    title: {
      en: 'A Telegram Mini App that took 42% of orders in 3 months',
      ru: 'Telegram Mini App, который за 3 месяца забрал 42% заказов',
    },
    summary: {
      en: 'Ordering, payments and courier tracking right inside Telegram — no app install required.',
      ru: 'Заказ, оплата и отслеживание курьера прямо в Telegram — без установки приложения.',
    },
    services: [
      { en: 'Telegram Mini App', ru: 'Telegram Mini App' },
      { en: 'Telegram bot', ru: 'Telegram-бот' },
      { en: 'Backend & API', ru: 'Backend и API' },
    ],
    stack: ['Vue 3', 'Nuxt', 'grammY', 'Node.js', 'PostgreSQL'],
    hue: 199,
    cover: 'telegram',
    duration: { en: '10 weeks', ru: '10 недель' },
    team: { en: '4 people', ru: '4 человека' },
    metrics: [
      { value: '42%', label: { en: 'of all orders via Telegram', ru: 'всех заказов через Telegram' } },
      { value: '+27%', label: { en: 'average check', ru: 'к среднему чеку' } },
      { value: '1.9 s', label: { en: 'to open the menu', ru: 'на открытие меню' } },
    ],
    challenge: {
      en: 'Deliveo’s native app was expensive to promote and most first-time customers dropped off at the install step. Their audience already lived in Telegram — the question was how to sell there without losing the native-app experience.',
      ru: 'Продвигать нативное приложение Deliveo было дорого, а большинство новых клиентов отваливались на этапе установки. Аудитория и так жила в Telegram — вопрос был в том, как продавать там, не теряя качества нативного приложения.',
    },
    solution: {
      en: 'We built a Mini App that feels native: Telegram theme colours, haptic feedback, the main button for checkout and payments through Telegram’s built-in providers.',
      ru: 'Сделали Mini App, который ощущается нативным: цвета темы Telegram, тактильная отдача, главная кнопка для оформления и оплата через встроенных провайдеров Telegram.',
    },
    solutionPoints: [
      { en: 'Menu with modifiers, combos and a smart upsell block', ru: 'Меню с модификаторами, комбо и умным блоком допродаж' },
      { en: 'Live courier map and push updates from the bot', ru: 'Живая карта курьера и пуш-уведомления от бота' },
      { en: 'One-tap re-order and referral links with bonuses', ru: 'Повтор заказа в одно касание и реферальные ссылки с бонусами' },
      { en: 'Shared backend with the existing app and POS integration', ru: 'Общий бэкенд с текущим приложением и интеграция с кассой' },
    ],
    result: {
      en: 'Within three months Telegram became the largest ordering channel. Customer acquisition cost fell by half and the upsell block raised the average check by 27%.',
      ru: 'За три месяца Telegram стал главным каналом заказов. Стоимость привлечения клиента снизилась вдвое, а блок допродаж поднял средний чек на 27%.',
    },
    quote: {
      text: {
        en: 'Our customers order without even noticing they’re in Telegram. Best decision we made this year.',
        ru: 'Клиенты заказывают и даже не замечают, что они в Telegram. Лучшее решение за год.',
      },
      author: 'Aigerim Nurlanova',
      role: { en: 'Head of Product, Deliveo', ru: 'Head of Product, Deliveo' },
    },
  },
  {
    slug: 'atelier-noir',
    client: 'Atelier Noir',
    year: 2025,
    country: { en: 'France', ru: 'Франция' },
    industry: { en: 'Fashion e-commerce', ru: 'Fashion-ритейл' },
    title: {
      en: 'A headless store for a Paris fashion label',
      ru: 'Headless-магазин для парижского бренда одежды',
    },
    summary: {
      en: 'An editorial-grade online store with a 98 Lighthouse score and checkout in three steps.',
      ru: 'Интернет-магазин уровня fashion-журнала: Lighthouse 98 и оформление заказа в три шага.',
    },
    services: [
      { en: 'Website', ru: 'Сайт' },
      { en: 'UI/UX', ru: 'UI/UX' },
      { en: 'E-commerce', ru: 'E-commerce' },
    ],
    stack: ['Next.js', 'Shopify Storefront API', 'Sanity', 'Vercel'],
    hue: 18,
    cover: 'commerce',
    duration: { en: '3 months', ru: '3 месяца' },
    team: { en: '4 people', ru: '4 человека' },
    metrics: [
      { value: '+64%', label: { en: 'conversion rate', ru: 'к конверсии' } },
      { value: '98', label: { en: 'Lighthouse performance', ru: 'Lighthouse: скорость' } },
      { value: '−51%', label: { en: 'cart abandonment', ru: 'брошенных корзин' } },
    ],
    challenge: {
      en: 'The brand’s campaigns were shot like magazine covers, but its theme-based store looked generic and was slow on mobile, where 78% of traffic came from.',
      ru: 'Кампании бренда снимались как обложки журналов, а магазин на шаблонной теме выглядел безлико и тормозил на мобильных — откуда приходило 78% трафика.',
    },
    solution: {
      en: 'A headless Next.js storefront on top of Shopify, with editorial pages managed in Sanity so the marketing team can build lookbooks on their own.',
      ru: 'Headless-витрина на Next.js поверх Shopify; редакционные страницы управляются в Sanity, и маркетинг сам собирает лукбуки.',
    },
    solutionPoints: [
      { en: 'Art-directed product pages with lazy video and zoom', ru: 'Арт-дирекшн карточек товара с ленивым видео и зумом' },
      { en: 'Three-step checkout with Apple Pay and Google Pay', ru: 'Оформление в три шага с Apple Pay и Google Pay' },
      { en: 'FR / EN / DE localisation with per-market pricing', ru: 'Локализация FR / EN / DE и цены по рынкам' },
      { en: 'Edge caching and image pipeline in AVIF', ru: 'Кеширование на edge и конвейер изображений в AVIF' },
    ],
    result: {
      en: 'Conversion grew by 64% in the first season, cart abandonment halved, and the store now scores 98 on Lighthouse performance on mobile.',
      ru: 'Конверсия за первый сезон выросла на 64%, брошенных корзин стало вдвое меньше, а мобильная оценка скорости в Lighthouse — 98.',
    },
  },
  {
    slug: 'medline',
    client: 'MedLine Clinics',
    year: 2024,
    country: { en: 'Moldova', ru: 'Молдова' },
    industry: { en: 'Healthcare', ru: 'Медицина' },
    title: {
      en: 'Online booking for a network of 9 clinics',
      ru: 'Онлайн-запись для сети из 9 клиник',
    },
    summary: {
      en: 'Patient booking on web and Telegram, synced with the clinics’ medical information system.',
      ru: 'Запись пациентов на сайте и в Telegram с синхронизацией с медицинской информационной системой.',
    },
    services: [
      { en: 'Web app', ru: 'Веб-приложение' },
      { en: 'Telegram bot', ru: 'Telegram-бот' },
      { en: 'Integrations', ru: 'Интеграции' },
    ],
    stack: ['Nuxt', 'Python', 'FastAPI', 'aiogram', 'PostgreSQL'],
    hue: 172,
    cover: 'booking',
    duration: { en: '4 months', ru: '4 месяца' },
    team: { en: '5 people', ru: '5 человек' },
    metrics: [
      { value: '61%', label: { en: 'of bookings now online', ru: 'записей теперь онлайн' } },
      { value: '−70%', label: { en: 'call-centre load', ru: 'нагрузки на колл-центр' } },
      { value: '−23%', label: { en: 'no-shows', ru: 'неявок' } },
    ],
    challenge: {
      en: 'Patients could only book by phone, the call centre was overloaded during peak hours, and a quarter of appointments ended in no-shows.',
      ru: 'Записаться можно было только по телефону, колл-центр не справлялся в часы пик, а четверть визитов заканчивалась неявкой.',
    },
    solution: {
      en: 'A booking web app and a Telegram bot sharing one FastAPI backend that syncs schedules with the clinic’s MIS in real time.',
      ru: 'Веб-приложение записи и Telegram-бот на общем бэкенде FastAPI, который синхронизирует расписание с МИС клиники в реальном времени.',
    },
    solutionPoints: [
      { en: 'Search by doctor, specialty, clinic or nearest free slot', ru: 'Поиск по врачу, специальности, клинике или ближайшему окну' },
      { en: 'Reminders and one-tap rescheduling in Telegram', ru: 'Напоминания и перенос записи в одно касание в Telegram' },
      { en: 'Two-way sync with the medical information system', ru: 'Двусторонняя синхронизация с МИС' },
      { en: 'Personal data handled under Moldovan law and GDPR', ru: 'Обработка персональных данных по закону РМ и GDPR' },
    ],
    result: {
      en: 'Within a year 61% of appointments moved online, the call centre handles 70% fewer calls and reminders cut no-shows by almost a quarter.',
      ru: 'За год 61% записей переехали в онлайн, колл-центр получает на 70% меньше звонков, а напоминания сократили неявки почти на четверть.',
    },
  },
  {
    slug: 'cargoflow',
    client: 'CargoFlow',
    year: 2025,
    country: { en: 'Germany', ru: 'Германия' },
    industry: { en: 'Logistics', ru: 'Логистика' },
    title: {
      en: 'A logistics platform with route planning for 800 trucks',
      ru: 'Логистическая платформа с планированием маршрутов на 800 грузовиков',
    },
    summary: {
      en: 'Dispatcher web platform and driver app replacing spreadsheets and phone calls.',
      ru: 'Веб-платформа диспетчера и приложение водителя вместо таблиц и звонков.',
    },
    services: [
      { en: 'Web app', ru: 'Веб-приложение' },
      { en: 'Mobile app', ru: 'Мобильное приложение' },
      { en: 'Backend & API', ru: 'Backend и API' },
    ],
    stack: ['React', 'NestJS', 'Python', 'PostgreSQL', 'Redis', 'Flutter'],
    hue: 222,
    cover: 'analytics',
    duration: { en: '7 months', ru: '7 месяцев' },
    team: { en: '8 people', ru: '8 человек' },
    metrics: [
      { value: '−17%', label: { en: 'empty mileage', ru: 'холостого пробега' } },
      { value: '2.5 h', label: { en: 'saved per dispatcher daily', ru: 'экономии диспетчера в день' } },
      { value: '800', label: { en: 'trucks managed live', ru: 'грузовиков онлайн' } },
    ],
    challenge: {
      en: 'Dispatchers juggled Excel, phone calls and three tracking tools. Trucks often returned empty and nobody had a real-time picture of the fleet.',
      ru: 'Диспетчеры жонглировали Excel, звонками и тремя трекерами. Машины часто возвращались пустыми, и ни у кого не было картины парка в реальном времени.',
    },
    solution: {
      en: 'A single platform: live fleet map, order board, a Python route optimiser and a driver app with documents and proof of delivery.',
      ru: 'Единая платформа: живая карта парка, доска заказов, оптимизатор маршрутов на Python и приложение водителя с документами и подтверждением доставки.',
    },
    solutionPoints: [
      { en: 'Route optimisation that suggests return loads', ru: 'Оптимизация маршрутов с подбором обратной загрузки' },
      { en: 'Driver app with e-CMR, photos and signatures', ru: 'Приложение водителя с e-CMR, фото и подписями' },
      { en: 'Telematics integrations for four GPS vendors', ru: 'Интеграции с телематикой четырёх GPS-поставщиков' },
      { en: 'Analytics dashboards for management', ru: 'Аналитические дашборды для руководства' },
    ],
    result: {
      en: 'Empty mileage dropped by 17% in the first quarter, and each dispatcher saves around two and a half hours a day.',
      ru: 'Холостой пробег за первый квартал снизился на 17%, а каждый диспетчер экономит около двух с половиной часов в день.',
    },
  },
];

export function getCase(slug: string) {
  return cases.find((c) => c.slug === slug);
}
