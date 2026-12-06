import type { KeyValue, Localized, Project } from './types';

/**
 * Project catalogue. Structure mirrors a headless-CMS schema so the owner can
 * later edit these entries (or move them into Sanity/Payload) without touching
 * components.
 *
 * DATA POLICY: confirmed facts only. Anything unverified is set to a neutral
 * "уточняется / se precizează" value AND listed in `unconfirmed` for follow-up.
 * Descriptions are rewritten professionally — NOT copied from the old site.
 * Images are the developer's own renders and photos, taken from the legacy
 * pamirconstruct.md site (see docs/IMAGE-CREDITS.md). `coverKind: 'render'`
 * makes the UI caption the picture as a visualisation, never as a photo.
 *
 * Names are typeset: "Botanic Star 2 —" is tied with no-break spaces
 * ( ), so wherever a name wraps — footer, cards, form options — the
 * dash never opens a line and the "2" never leaves "Star".
 */

/** Neutral value for a fact the owner has not confirmed yet. */
export const TBD: Localized = { ru: 'Уточняется', ro: 'Se precizează' };

/** True for an unconfirmed value: it must never be shown as a fact in a summary. */
export function isTbd(value: Localized): boolean {
  return value.ru === TBD.ru;
}

export const projects: Project[] = [
  {
    slug: 'botanic-star-2-blocks-3-4',
    name: { ru: 'Botanic Star 2 — блоки 3 и 4', ro: 'Botanic Star 2 — blocurile 3 și 4' },
    tagline: {
      ru: 'Жилой комплекс в секторе Ботаника',
      ro: 'Complex rezidențial în sectorul Botanica',
    },
    status: 'construction',
    district: { ru: 'Ботаника', ro: 'Botanica' },
    address: { ru: 'ул. Гика Водэ, 3', ro: 'str. Ghica Vodă, 3' },
    featured: true,
    // "-v2": the tighter re-crop (1300×1074) under a new URL, so no image
    // optimizer or browser cache keeps serving the old frame.
    cover: '/photos/projects/botanic-star-2-blocks-3-4/cover-v2.jpg',
    coverKind: 'render',
    gallery: [],
    excerpt: {
      ru: 'Завершающие блоки квартала Botanic Star 2 с закрытым двором, подземной парковкой и автономным отоплением.',
      ro: 'Blocurile finale ale cvartalului Botanic Star 2, cu curte închisă, parcare subterană și încălzire autonomă.',
    },
    // One paragraph: the engineering and the neighbourhood are listed in
    // full below (specs, advantages, «Рядом с домом»), so they are not
    // retold here.
    description: [
      {
        ru: 'Блоки 3 и 4 завершают квартал Botanic Star 2 в секторе Ботаника, одном из самых зелёных в Кишинёве. Территория комплекса закрыта и благоустроена для жильцов.',
        ro: 'Blocurile 3 și 4 completează cvartalul Botanic Star 2 din sectorul Botanica, unul dintre cele mai verzi din Chișinău. Teritoriul complexului este închis și amenajat pentru locatari.',
      },
    ],
    specs: [
      { key: 'status', label: { ru: 'Статус', ro: 'Status' }, value: { ru: 'В строительстве', ro: 'În construcție' } },
      { key: 'floors', label: { ru: 'Этажность', ro: 'Etaje' }, value: TBD },
      { key: 'rooms', label: { ru: 'Типы квартир', ro: 'Tipuri de apartamente' }, value: { ru: '1–3 комнаты', ro: '1–3 camere' } },
      { key: 'heating', label: { ru: 'Отопление', ro: 'Încălzire' }, value: { ru: 'Автономное', ro: 'Autonomă' } },
      { key: 'parking', label: { ru: 'Парковка', ro: 'Parcare' }, value: { ru: 'Подземная', ro: 'Subterană' } },
      { key: 'deadline', label: { ru: 'Срок сдачи', ro: 'Termen de dare în exploatare' }, value: TBD },
    ],
    advantages: [
      { icon: 'seismic', label: { ru: 'Сейсмостойкость', ro: 'Rezistență seismică' } },
      { icon: 'warm-floor', label: { ru: 'Тёплые полы', ro: 'Pardoseli calde' } },
      { icon: 'heating', label: { ru: 'Автономный котёл', ro: 'Cazan autonom' } },
      // «Ипотека / Prima Casă» removed (2026-10-31): the site promises no
      // mortgage, instalment or state programme until the owner confirms one.
      { icon: 'closed-yard', label: { ru: 'Закрытый двор', ro: 'Curte închisă' } },
      { icon: 'video', label: { ru: 'Видеонаблюдение', ro: 'Supraveghere video' } },
      { icon: 'parking', label: { ru: 'Подземная парковка', ro: 'Parcare subterană' } },
      { icon: 'playground', label: { ru: 'Детская площадка', ro: 'Loc de joacă' } },
    ],
    floorplans: [
      { id: 'bs2-1r', rooms: 1, floor: TBD, available: false, status: 'unknown', placeholder: true },
      { id: 'bs2-2r', rooms: 2, floor: TBD, available: false, status: 'unknown', placeholder: true },
      { id: 'bs2-3r', rooms: 3, floor: TBD, available: false, status: 'unknown', placeholder: true },
    ],
    nearby: [
      { icon: 'school', label: { ru: 'Школы и детские сады', ro: 'Școli și grădinițe' } },
      { icon: 'store', label: { ru: 'Магазины и супермаркеты', ro: 'Magazine și supermarketuri' } },
      { icon: 'park', label: { ru: 'Парки и зелёные зоны', ro: 'Parcuri și zone verzi' } },
      { icon: 'transport', label: { ru: 'Остановки транспорта', ro: 'Stații de transport' } },
    ],
    mapQuery: 'str. Ghica Vodă 3, Chișinău, Moldova',
    unconfirmed: [
      'Этажность и срок сдачи — уточнить у застройщика.',
      'На старом сайте фигурировало «Всего квартир: 10» — проверить, действительно ли это количество квартир, а не блоков/этажей.',
      'Реальные планировки и площади — заменить плейсхолдеры после получения материалов.',
    ],
  },
  {
    slug: 'eco-house',
    name: { ru: 'Eco House', ro: 'Eco House' },
    tagline: {
      ru: 'Жилой комплекс комфорт-класса в секторе Телецентр',
      ro: 'Complex rezidențial de clasă confort în sectorul Telecentru',
    },
    status: 'construction',
    district: { ru: 'Телецентр', ro: 'Telecentru' },
    address: undefined,
    featured: true,
    cover: '/photos/projects/eco-house/cover.jpg',
    hero: '/photos/projects/eco-house/hero.jpg',
    coverKind: 'render',
    gallery: [
      '/photos/projects/eco-house/hero.jpg',
    ],
    excerpt: {
      ru: 'Комплекс комфорт-класса с автономным отоплением, тёплыми полами, подземной парковкой и озеленённым двором.',
      ro: 'Complex de clasă confort cu încălzire autonomă, pardoseli calde, parcare subterană și curte verde.',
    },
    description: [
      {
        ru: 'Eco House строится в секторе Телецентр, недалеко от центра Кишинёва. Это комплекс комфорт-класса с озеленённым двором и детской площадкой.',
        ro: 'Eco House se construiește în sectorul Telecentru, aproape de centrul Chișinăului. Este un complex de clasă confort, cu curte verde și loc de joacă.',
      },
    ],
    specs: [
      { key: 'status', label: { ru: 'Статус', ro: 'Status' }, value: { ru: 'В строительстве', ro: 'În construcție' } },
      { key: 'class', label: { ru: 'Класс', ro: 'Clasă' }, value: { ru: 'Комфорт', ro: 'Confort' } },
      { key: 'floors', label: { ru: 'Этажность', ro: 'Etaje' }, value: TBD },
      { key: 'heating', label: { ru: 'Отопление', ro: 'Încălzire' }, value: { ru: 'Автономное', ro: 'Autonomă' } },
      { key: 'parking', label: { ru: 'Парковка', ro: 'Parcare' }, value: { ru: 'Подземная', ro: 'Subterană' } },
      { key: 'deadline', label: { ru: 'Срок сдачи', ro: 'Termen de dare în exploatare' }, value: TBD },
    ],
    advantages: [
      { icon: 'heating', label: { ru: 'Автономное отопление', ro: 'Încălzire autonomă' } },
      { icon: 'warm-floor', label: { ru: 'Тёплые полы', ro: 'Pardoseli calde' } },
      { icon: 'parking', label: { ru: 'Подземная парковка', ro: 'Parcare subterană' } },
      { icon: 'garden', label: { ru: 'Озеленённый двор', ro: 'Curte verde' } },
      { icon: 'playground', label: { ru: 'Детская площадка', ro: 'Loc de joacă' } },
    ],
    floorplans: [
      { id: 'eco-1r', rooms: 1, floor: TBD, available: false, status: 'unknown', placeholder: true },
      { id: 'eco-2r', rooms: 2, floor: TBD, available: false, status: 'unknown', placeholder: true },
      { id: 'eco-3r', rooms: 3, floor: TBD, available: false, status: 'unknown', placeholder: true },
    ],
    nearby: [
      { icon: 'store', label: { ru: 'Магазины', ro: 'Magazine' } },
      { icon: 'park', label: { ru: 'Зелёные зоны', ro: 'Zone verzi' } },
      { icon: 'transport', label: { ru: 'Транспорт', ro: 'Transport' } },
    ],
    mapQuery: 'Telecentru, Chișinău, Moldova',
    unconfirmed: [
      'Точный адрес, этажность и срок сдачи — уточнить у застройщика.',
      'Галерея и планировки — временные плейсхолдеры.',
    ],
  },
  {
    slug: 'botanic-star-2-block-2',
    name: { ru: 'Botanic Star 2 — блок 2', ro: 'Botanic Star 2 — blocul 2' },
    tagline: { ru: 'Завершённый блок квартала Botanic Star 2', ro: 'Bloc finalizat al cvartalului Botanic Star 2' },
    status: 'completed',
    district: { ru: 'Ботаника', ro: 'Botanica' },
    address: undefined,
    cover: '/photos/projects/botanic-star-2-block-2/cover.jpg',
    coverKind: 'render',
    gallery: [],
    excerpt: {
      ru: 'Сданный блок квартала Botanic Star 2 в обжитом зелёном районе Ботаника.',
      ro: 'Bloc finalizat al cvartalului Botanic Star 2, în sectorul verde și locuit Botanica.',
    },
    description: [
      {
        ru: 'Блок 2 входит в сданную очередь квартала Botanic Star 2 в секторе Ботаника. Дом заселён, двор благоустроен.',
        ro: 'Blocul 2 face parte din etapa finalizată a cvartalului Botanic Star 2 din sectorul Botanica. Blocul este locuit, iar curtea este amenajată.',
      },
    ],
    specs: [
      { key: 'status', label: { ru: 'Статус', ro: 'Status' }, value: { ru: 'Сдан', ro: 'Finalizat' } },
      { key: 'district', label: { ru: 'Район', ro: 'Sector' }, value: { ru: 'Ботаника', ro: 'Botanica' } },
      { key: 'heating', label: { ru: 'Отопление', ro: 'Încălzire' }, value: { ru: 'Автономное', ro: 'Autonomă' } },
      { key: 'parking', label: { ru: 'Парковка', ro: 'Parcare' }, value: { ru: 'Подземная', ro: 'Subterană' } },
    ],
    advantages: [
      { icon: 'closed-yard', label: { ru: 'Закрытый двор', ro: 'Curte închisă' } },
      { icon: 'parking', label: { ru: 'Подземная парковка', ro: 'Parcare subterană' } },
      { icon: 'video', label: { ru: 'Видеонаблюдение', ro: 'Supraveghere video' } },
      { icon: 'playground', label: { ru: 'Детская площадка', ro: 'Loc de joacă' } },
    ],
    floorplans: [],
    nearby: [
      { icon: 'school', label: { ru: 'Школы и сады', ro: 'Școli și grădinițe' } },
      { icon: 'store', label: { ru: 'Магазины', ro: 'Magazine' } },
      { icon: 'transport', label: { ru: 'Транспорт', ro: 'Transport' } },
    ],
    mapQuery: 'Botanica, Chișinău, Moldova',
    unconfirmed: ['Год сдачи и точный адрес — уточнить.', 'Фотографии сданного дома — добавить из архива.'],
  },
  {
    slug: 'botanic-star-2-block-1',
    name: { ru: 'Botanic Star 2 — блок 1', ro: 'Botanic Star 2 — blocul 1' },
    tagline: { ru: 'Завершённый блок квартала Botanic Star 2', ro: 'Bloc finalizat al cvartalului Botanic Star 2' },
    status: 'completed',
    district: { ru: 'Ботаника', ro: 'Botanica' },
    address: undefined,
    cover: '/photos/projects/botanic-star-2-block-1/cover.jpg',
    hero: '/photos/projects/botanic-star-2-block-1/cover.jpg',
    coverKind: 'render',
    // The tower stands right of centre in a 2000×924 render (x≈800–1440):
    // 60% centres it in portrait and square crops, whole width in frame.
    coverPosition: '60% 50%',
    gallery: [
      '/photos/projects/company/about.jpg',
    ],
    excerpt: {
      ru: 'Первый сданный блок квартала Botanic Star 2 в секторе Ботаника.',
      ro: 'Primul bloc finalizat al cvartalului Botanic Star 2, în sectorul Botanica.',
    },
    description: [
      {
        ru: 'С блока 1 начался квартал Botanic Star 2 в секторе Ботаника. Дом сдан и полностью заселён.',
        ro: 'Cu blocul 1 a început cvartalul Botanic Star 2 din sectorul Botanica. Blocul este finalizat și complet locuit.',
      },
    ],
    specs: [
      { key: 'status', label: { ru: 'Статус', ro: 'Status' }, value: { ru: 'Сдан', ro: 'Finalizat' } },
      { key: 'district', label: { ru: 'Район', ro: 'Sector' }, value: { ru: 'Ботаника', ro: 'Botanica' } },
      { key: 'heating', label: { ru: 'Отопление', ro: 'Încălzire' }, value: { ru: 'Автономное', ro: 'Autonomă' } },
      { key: 'parking', label: { ru: 'Парковка', ro: 'Parcare' }, value: { ru: 'Подземная', ro: 'Subterană' } },
    ],
    advantages: [
      { icon: 'closed-yard', label: { ru: 'Закрытый двор', ro: 'Curte închisă' } },
      { icon: 'parking', label: { ru: 'Подземная парковка', ro: 'Parcare subterană' } },
      { icon: 'video', label: { ru: 'Видеонаблюдение', ro: 'Supraveghere video' } },
    ],
    floorplans: [],
    nearby: [
      { icon: 'school', label: { ru: 'Школы и сады', ro: 'Școli și grădinițe' } },
      { icon: 'store', label: { ru: 'Магазины', ro: 'Magazine' } },
      { icon: 'transport', label: { ru: 'Транспорт', ro: 'Transport' } },
    ],
    mapQuery: 'Botanica, Chișinău, Moldova',
    unconfirmed: ['Год сдачи и точный адрес — уточнить.', 'Фотографии — добавить из архива.'],
  },
  {
    slug: 'botanic-star',
    name: { ru: 'Botanic Star', ro: 'Botanic Star' },
    tagline: { ru: 'Завершённый жилой комплекс в секторе Ботаника', ro: 'Complex rezidențial finalizat în sectorul Botanica' },
    status: 'completed',
    district: { ru: 'Ботаника', ro: 'Botanica' },
    address: undefined,
    cover: '/photos/projects/botanic-star/cover.jpg',
    coverKind: 'photo',
    // A 1200×1803 worm's-eye shot with ~8% sky above the crown: anchor the
    // crop to the top so portrait and square frames keep the whole crown and
    // take the trim from the dark ground-floor windows.
    coverPosition: '50% 0%',
    gallery: [
      '/photos/projects/botanic-star/gallery-1.jpg',
      '/photos/projects/botanic-star/gallery-2.jpg',
      '/photos/projects/botanic-star/gallery-3.jpg',
      '/photos/projects/botanic-star/gallery-4.jpg',
    ],
    excerpt: {
      ru: 'Первый комплекс линейки Botanic — сданный дом в центре сектора Ботаника.',
      ro: 'Primul complex din linia Botanic — bloc finalizat în centrul sectorului Botanica.',
    },
    description: [
      {
        ru: 'Botanic Star дал имя линейке проектов Botanic. Комплекс стоит в центральной части сектора Ботаника и полностью заселён.',
        ro: 'Botanic Star a dat numele liniei de proiecte Botanic. Complexul se află în partea centrală a sectorului Botanica și este complet locuit.',
      },
    ],
    specs: [
      { key: 'status', label: { ru: 'Статус', ro: 'Status' }, value: { ru: 'Сдан', ro: 'Finalizat' } },
      { key: 'district', label: { ru: 'Район', ro: 'Sector' }, value: { ru: 'Ботаника (центр)', ro: 'Botanica (centru)' } },
    ],
    advantages: [
      { icon: 'closed-yard', label: { ru: 'Благоустроенный двор', ro: 'Curte amenajată' } },
      { icon: 'parking', label: { ru: 'Парковка', ro: 'Parcare' } },
    ],
    floorplans: [],
    nearby: [
      { icon: 'store', label: { ru: 'Магазины', ro: 'Magazine' } },
      { icon: 'transport', label: { ru: 'Транспорт', ro: 'Transport' } },
    ],
    mapQuery: 'Botanica, Chișinău, Moldova',
    unconfirmed: ['Год сдачи, адрес и характеристики — уточнить.', 'Фотографии — добавить из архива (сейчас используются снимки со старого сайта).'],
  },
  {
    slug: 'botanic-park',
    name: { ru: 'Botanic Park', ro: 'Botanic Park' },
    tagline: { ru: 'Завершённый жилой комплекс с развитой инфраструктурой', ro: 'Complex rezidențial finalizat cu infrastructură dezvoltată' },
    status: 'completed',
    district: { ru: 'Ботаника', ro: 'Botanica' },
    address: undefined,
    // The tree-framed facade study leads, cut at the source rather than by
    // object-position: "cover-v2" is gallery-1's original (1800px) with its
    // bottom 11.5% removed (white van, lamp heads, the red sale sign, car
    // roofs), 1800×1059. Cards up to 5:3 crop it only sideways; in 16:9 the
    // 4% overflow comes off the bottom (coverPosition), so the roofline stays
    // and no frame shape brings the street back. It is also the hero. The old
    // street shot (cover.jpg: leaning pole, cables, parked cars) is not used.
    // One spare picture, so About carries gallery-2 and there is no gallery.
    cover: '/photos/projects/botanic-park/cover-v2.jpg',
    coverKind: 'photo',
    coverPosition: '50% 0%',
    gallery: ['/photos/projects/botanic-park/gallery-2.jpg'],
    excerpt: {
      ru: 'Сданный комплекс с собственной инфраструктурой: детская площадка, супермаркет, парковка, детский сад.',
      ro: 'Complex finalizat cu infrastructură proprie: loc de joacă, supermarket, parcare, grădiniță.',
    },
    description: [
      {
        // The amenities themselves are listed once, in Advantages below.
        ru: 'Botanic Park — сданный комплекс в секторе Ботаника с собственной инфраструктурой на территории.',
        ro: 'Botanic Park este un complex finalizat în sectorul Botanica, cu infrastructură proprie pe teritoriu.',
      },
    ],
    specs: [
      { key: 'status', label: { ru: 'Статус', ro: 'Status' }, value: { ru: 'Сдан', ro: 'Finalizat' } },
      { key: 'district', label: { ru: 'Район', ro: 'Sector' }, value: { ru: 'Ботаника', ro: 'Botanica' } },
    ],
    advantages: [
      { icon: 'playground', label: { ru: 'Детская площадка', ro: 'Loc de joacă' } },
      { icon: 'store', label: { ru: 'Супермаркет', ro: 'Supermarket' } },
      { icon: 'parking', label: { ru: 'Парковка', ro: 'Parcare' } },
      { icon: 'kindergarten', label: { ru: 'Детский сад', ro: 'Grădiniță' } },
    ],
    floorplans: [],
    nearby: [
      { icon: 'store', label: { ru: 'Магазины', ro: 'Magazine' } },
      { icon: 'school', label: { ru: 'Детский сад', ro: 'Grădiniță' } },
      { icon: 'transport', label: { ru: 'Транспорт', ro: 'Transport' } },
    ],
    mapQuery: 'Botanica, Chișinău, Moldova',
    unconfirmed: ['Точный адрес и год сдачи — уточнить.', 'Фотографии — добавить.'],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  // Featured first, then the rest — keeps the homepage curated but complete.
  return [...projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
}

export const projectSlugs = projects.map((p) => p.slug);

/**
 * Up to `limit` confirmed specs for a short summary (the homepage feature
 * row): no status or district, which the meta line above it already shows,
 * and nothing still "Уточняется".
 */
export function summarySpecs(project: Project, limit = 3): KeyValue[] {
  return project.specs
    .filter((s) => s.key !== 'status' && s.key !== 'district' && !isTbd(s.value))
    .slice(0, limit);
}

/** The districts the catalogue covers, in catalogue order, each once. */
export function getDistricts(): Localized[] {
  const seen = new Set<string>();
  return projects
    .map((p) => p.district)
    .filter((d) => {
      if (seen.has(d.ru)) return false;
      seen.add(d.ru);
      return true;
    });
}
