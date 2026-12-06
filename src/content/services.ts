import type { Localized, Service } from './types';

/**
 * Services. NOTE: the old site mistakenly referenced another company
 * ("Construct Invest Garant Grup"). Every entry here uses Pamir Construct only.
 * The final list must be confirmed by the owner (see PLACEHOLDERS.md).
 *
 * The former "mortgage and Prima Casă support" entry is left out: mortgage
 * help and state programmes are not confirmed, so the site does not promise
 * them. Payment questions go to the sales team (see `purchase-consulting`).
 */
export const services: Service[] = [
  {
    slug: 'residential-construction',
    icon: 'building',
    title: { ru: 'Строительство жилых комплексов', ro: 'Construcția complexelor rezidențiale' },
    summary: {
      ru: 'Полный цикл: от котлована до сдачи дома в эксплуатацию.',
      ro: 'Ciclu complet: de la fundație până la darea blocului în exploatare.',
    },
    points: [
      { ru: 'Монолитно-каркасное и кирпичное строительство', ro: 'Construcție monolit-cadru și din cărămidă' },
      { ru: 'Контроль качества на каждом этапе', ro: 'Controlul calității la fiecare etapă' },
    ],
  },
  {
    slug: 'general-contracting',
    icon: 'hard-hat',
    title: { ru: 'Генеральный подряд', ro: 'Antrepriză generală' },
    summary: {
      ru: 'Управляем проектом и подрядчиками и отвечаем за результат и сроки.',
      ro: 'Gestionăm proiectul și subantreprenorii și răspundem pentru rezultat și termene.',
    },
    points: [
      { ru: 'Координация всех участников стройки', ro: 'Coordonarea tuturor participanților la construcție' },
      { ru: 'Прозрачное планирование и отчётность', ro: 'Planificare și raportare transparente' },
    ],
  },
  {
    slug: 'construction-works',
    icon: 'wrench',
    title: { ru: 'Строительно-монтажные работы', ro: 'Lucrări de construcții-montaj' },
    summary: {
      ru: 'Общестроительные, монтажные и инженерные работы силами собственной команды.',
      ro: 'Lucrări generale de construcție, montaj și inginerie, realizate de echipa proprie.',
    },
    points: [
      { ru: 'Инженерные системы и коммуникации', ro: 'Sisteme inginerești și rețele' },
      { ru: 'Фасадные и отделочные работы', ro: 'Lucrări de fațadă și finisaje' },
    ],
  },
  {
    slug: 'design',
    icon: 'ruler',
    title: { ru: 'Проектирование', ro: 'Proiectare' },
    summary: {
      ru: 'Архитектурное и инженерное проектирование жилых домов.',
      ro: 'Proiectarea arhitecturală și inginerească a blocurilor de locuit.',
    },
    points: [
      { ru: 'Планировки квартир', ro: 'Planurile apartamentelor' },
      { ru: 'Инженерные разделы проекта', ro: 'Secțiunile inginerești ale proiectului' },
    ],
  },
  {
    slug: 'landscaping',
    icon: 'trees',
    title: { ru: 'Благоустройство территории', ro: 'Amenajarea teritoriului' },
    summary: {
      ru: 'Закрытые дворы, озеленение и пешеходные зоны.',
      ro: 'Curți închise, spații verzi și zone pietonale.',
    },
    points: [
      { ru: 'Детские площадки и зоны отдыха', ro: 'Locuri de joacă și zone de odihnă' },
      { ru: 'Малые архитектурные формы', ro: 'Forme arhitecturale mici' },
    ],
  },
  {
    slug: 'purchase-consulting',
    icon: 'handshake',
    title: { ru: 'Консультации по покупке квартиры', ro: 'Consultanță la cumpărarea apartamentului' },
    summary: {
      ru: 'Помогаем выбрать комплекс, квартиру и планировку под ваш бюджет.',
      ro: 'Vă ajutăm să alegeți complexul, apartamentul și planul potrivit bugetului dvs.',
    },
    points: [
      { ru: 'Подбор по бюджету, площади и этажу', ro: 'Selecție după buget, suprafață și etaj' },
      { ru: 'Ответы на вопросы об оплате', ro: 'Răspunsuri la întrebările despre plată' },
    ],
  },
  {
    slug: 'legal-support',
    icon: 'scale',
    title: { ru: 'Юридическое сопровождение', ro: 'Asistență juridică' },
    summary: {
      ru: 'Оформление сделки и документов на квартиру.',
      ro: 'Perfectarea tranzacției și a actelor pentru apartament.',
    },
    points: [
      { ru: 'Проверка и подготовка документов', ro: 'Verificarea și pregătirea actelor' },
      { ru: 'Сопровождение до получения ключей', ro: 'Asistență până la primirea cheilor' },
    ],
  },
];

/** Services 01–05 are building work; the rest accompany the buyer. */
export const BUILD_SERVICES = 5;

export interface PurchaseStep {
  title: Localized;
  text: Localized;
}

/**
 * The buyer's path, shown on the services page. Copied from the homepage
 * steps (content/home.ts) so the page does not depend on homepage blocks.
 * Step 04 names no payment schemes: mortgage, Prima Casă and instalments are
 * not confirmed, so the step only says the terms are discussed.
 */
export const purchaseSteps: PurchaseStep[] = [
  {
    title: { ru: 'Выбор комплекса', ro: 'Alegerea complexului' },
    text: { ru: 'Знакомитесь с проектами и выбираете подходящий.', ro: 'Vă familiarizați cu proiectele și îl alegeți pe cel potrivit.' },
  },
  {
    title: { ru: 'Консультация', ro: 'Consultația' },
    text: { ru: 'Менеджер отвечает на вопросы и подбирает варианты.', ro: 'Managerul răspunde la întrebări și vă propune variante.' },
  },
  {
    title: { ru: 'Выбор квартиры', ro: 'Alegerea apartamentului' },
    text: { ru: 'Определяетесь с планировкой, этажом и площадью.', ro: 'Alegeți planul, etajul și suprafața.' },
  },
  {
    title: { ru: 'Условия оплаты', ro: 'Condițiile de plată' },
    text: { ru: 'Обсуждаете с менеджером, как будете платить.', ro: 'Discutați cu managerul cum veți achita.' },
  },
  {
    title: { ru: 'Оформление', ro: 'Perfectarea actelor' },
    text: { ru: 'Готовим и подписываем документы по сделке.', ro: 'Pregătim și semnăm actele tranzacției.' },
  },
  {
    title: { ru: 'Получение ключей', ro: 'Primirea cheilor' },
    text: { ru: 'Получаете ключи от своей квартиры.', ro: 'Primiți cheile apartamentului dvs.' },
  },
];
