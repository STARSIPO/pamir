import type { Localized, Stat } from './types';
import { projects } from './projects';

/** Company stats, DERIVED from the real project list (truthful). The old
 *  «10+ лет» / «500+ квартир» placeholders are gone until the owner confirms
 *  real figures; the `placeholder` flag on Stat stays for that day. */
export function getStats(): Stat[] {
  const completed = projects.filter((p) => p.status === 'completed').length;
  const construction = projects.filter((p) => p.status === 'construction').length;
  return [
    { value: completed, label: { ru: 'Сданных объектов', ro: 'Obiecte finalizate' } },
    { value: construction, label: { ru: 'В строительстве', ro: 'În construcție' } },
  ];
}

export interface Advantage {
  n: string;
  title: Localized;
  text: Localized;
}

/**
 * «Почему Pamir Construct» on the homepage. Every line restates a fact from
 * src/content/projects.ts (status, specs, advantages) — no slogans, no
 * figures. Update these when the catalogue changes:
 *   01  status 'completed' (all four in Botanica)
 *   02  specs heating «Автономное» + parking «Подземная»: every Botanic Star 2
 *       block and Eco House
 *   03  advantages closed-yard + video: every Botanic Star 2 block
 *   04  Botanic Park playground / store / kindergarten; Eco House garden +
 *       playground
 */
export const advantages: Advantage[] = [
  {
    n: '01',
    title: { ru: 'Сданные дома', ro: 'Blocuri finalizate' },
    text: {
      ru: 'В секторе Ботаника уже сданы Botanic Star, Botanic Park и первые два блока Botanic Star 2.',
      ro: 'În sectorul Botanica sunt deja finalizate Botanic Star, Botanic Park și primele două blocuri din Botanic Star 2.',
    },
  },
  {
    n: '02',
    title: { ru: 'Отопление и парковка', ro: 'Încălzire și parcare' },
    text: {
      ru: 'Автономное отопление и подземная парковка — во всех блоках Botanic Star 2 и в Eco House.',
      ro: 'Încălzire autonomă și parcare subterană — în toate blocurile Botanic Star 2 și în Eco House.',
    },
  },
  {
    n: '03',
    title: { ru: 'Закрытые дворы', ro: 'Curți închise' },
    text: {
      ru: 'У блоков Botanic Star 2 — закрытый двор с видеонаблюдением.',
      ro: 'Blocurile Botanic Star 2 au curte închisă, cu supraveghere video.',
    },
  },
  {
    n: '04',
    title: { ru: 'Инфраструктура на территории', ro: 'Infrastructură pe teritoriu' },
    text: {
      ru: 'В Botanic Park — детская площадка, супермаркет и детский сад; в Eco House — озеленённый двор с детской площадкой.',
      ro: 'La Botanic Park — loc de joacă, supermarket și grădiniță; la Eco House — curte verde cu loc de joacă.',
    },
  },
];

export interface QualityFeature {
  icon: string;
  label: Localized;
}

/** Construction-quality highlights. Presence per-project must be verified —
 *  here they describe the company's general approach. */
export const qualityFeatures: QualityFeature[] = [
  { icon: 'seismic', label: { ru: 'Сейсмостойкие конструкции', ro: 'Structuri antiseismice' } },
  { icon: 'heating', label: { ru: 'Автономное отопление', ro: 'Încălzire autonomă' } },
  { icon: 'warm-floor', label: { ru: 'Тёплые полы', ro: 'Pardoseli calde' } },
  { icon: 'facade', label: { ru: 'Качественные фасады', ro: 'Fațade de calitate' } },
  { icon: 'video', label: { ru: 'Видеонаблюдение', ro: 'Supraveghere video' } },
  { icon: 'closed-yard', label: { ru: 'Закрытые дворы', ro: 'Curți închise' } },
  { icon: 'parking', label: { ru: 'Подземные парковки', ro: 'Parcări subterane' } },
  { icon: 'insulation', label: { ru: 'Теплоизоляция', ro: 'Izolație termică' } },
];

export interface Step {
  n: string;
  title: Localized;
  text: Localized;
}

/** The six-step buyer path — used by the services page (and /preview). */
export const steps: Step[] = [
  {
    n: '01',
    title: { ru: 'Выбор комплекса', ro: 'Alegerea complexului' },
    text: { ru: 'Знакомитесь с проектами и выбираете подходящий комплекс.', ro: 'Vă familiarizați cu proiectele și alegeți complexul potrivit.' },
  },
  {
    n: '02',
    title: { ru: 'Консультация', ro: 'Consultație' },
    text: { ru: 'Менеджер отвечает на вопросы и подбирает варианты.', ro: 'Managerul răspunde la întrebări și selectează variantele.' },
  },
  {
    n: '03',
    title: { ru: 'Выбор квартиры', ro: 'Alegerea apartamentului' },
    text: { ru: 'Определяетесь с планировкой, этажом и площадью.', ro: 'Stabiliți planul, etajul și suprafața.' },
  },
  {
    n: '04',
    title: { ru: 'Способ оплаты', ro: 'Modul de plată' },
    // No named mortgage, instalment or state programme until the owner confirms one.
    text: { ru: 'Обсуждаете с менеджером порядок и условия оплаты.', ro: 'Discutați cu managerul modalitatea și condițiile de plată.' },
  },
  {
    n: '05',
    title: { ru: 'Оформление', ro: 'Perfectarea' },
    text: { ru: 'Готовим и подписываем документы по сделке.', ro: 'Pregătim și semnăm documentele tranzacției.' },
  },
  {
    n: '06',
    title: { ru: 'Получение ключей', ro: 'Primirea cheilor' },
    text: { ru: 'Получаете квартиру и ключи от нового дома.', ro: 'Primiți apartamentul și cheile noii locuințe.' },
  },
];

/**
 * «Как выбрать квартиру» on the homepage: three steps, each one honest
 * sentence. No payment terms — the site promises no mortgage, instalments or
 * programmes until the owner confirms them.
 */
export const chooseSteps: Step[] = [
  {
    n: '1',
    title: { ru: 'Посмотрите проекты', ro: 'Vedeți proiectele' },
    text: {
      ru: 'Сравните комплексы, районы и стадию строительства в каталоге.',
      ro: 'Comparați complexele, sectoarele și stadiul construcției în catalog.',
    },
  },
  {
    n: '2',
    title: { ru: 'Обсудите варианты с менеджером', ro: 'Discutați variantele cu un manager' },
    text: {
      ru: 'Позвоните или оставьте заявку — менеджер расскажет о квартирах и ответит на вопросы.',
      ro: 'Sunați-ne sau lăsați o cerere: managerul vă prezintă apartamentele și răspunde la întrebări.',
    },
  },
  {
    n: '3',
    title: { ru: 'Согласуйте просмотр и дальнейшие действия', ro: 'Stabiliți vizionarea și pașii următori' },
    text: {
      ru: 'Выберите удобное время для просмотра и обсудите следующие шаги.',
      ro: 'Alegeți o oră convenabilă pentru vizionare și discutați ce urmează.',
    },
  },
];
