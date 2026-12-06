import { inventoryRu } from './inventory';
import { newsRu } from './news';

/** Russian UI strings. This file is the source of truth for the Dictionary shape. */
export const ru = {
  meta: {
    titleSuffix: 'Pamir Construct',
    defaultTitle: 'Pamir Construct — строительство жилых комплексов в Кишинёве',
    defaultDescription:
      'Pamir Construct строит жилые комплексы в Кишинёве. Проекты компании, планировки квартир и контакты отдела продаж.',
  },
  common: {
    learnMore: 'Подробнее',
    viewProject: 'Смотреть проект',
    viewProjects: 'Смотреть проекты',
    viewAllProjects: 'Все проекты',
    contactSales: 'Связаться с отделом продаж',
    contactUs: 'Связаться с нами',
    getConsultation: 'Получить консультацию',
    call: 'Позвонить',
    write: 'Написать в мессенджер',
    back: 'Назад',
    menu: 'Меню',
    close: 'Закрыть',
    loading: 'Загрузка…',
    status: { construction: 'В строительстве', completed: 'Сдан' },
    filters: { all: 'Все проекты', construction: 'В строительстве', completed: 'Сданные' },
    district: 'Район',
    address: 'Адрес',
    scrollHint: 'Листайте вниз',
  },
  nav: {
    home: 'Главная',
  },
  hero: {
    badge: 'Застройщик · Кишинёв',
    title: 'Жилые комплексы в Кишинёве',
    subtitle:
      'Pamir Construct — строительство современных домов с продуманными планировками и вниманием к качеству.',
    ctaProjects: 'Смотреть проекты',
    ctaContact: 'Связаться с нами',
  },
  about: {
    title: 'О компании',
    /** Home «О компании»: one short paragraph. */
    lead: 'Pamir Construct — строительная компания из Кишинёва. Ведём полный цикл строительства жилых комплексов: от проектирования до сдачи дома в эксплуатацию.',
    cta: 'Подробнее о компании',
  },
  stats: {
    eyebrow: 'Компания в цифрах',
    title: 'Опыт, который можно измерить',
    note: '* Часть показателей уточняется — будут обновлены по данным компании.',
  },
  featured: {
    eyebrow: 'Проекты',
    title: 'Наши проекты',
    subtitle: 'Реализованные и строящиеся проекты Pamir Construct в Кишинёве.',
    cta: 'Все проекты',
    /** Link line on each home project card. */
    more: 'Подробнее о проекте',
  },
  why: {
    eyebrow: 'Почему Pamir Construct',
    title: 'Почему Pamir Construct',
  },
  quality: {
    eyebrow: 'Качество строительства',
    title: 'Внимание к тому, что не видно на фасаде',
    subtitle:
      'Инженерные решения и материалы, которые обеспечивают комфорт и долговечность. Состав по каждому объекту уточняйте у отдела продаж.',
  },
  steps: {
    eyebrow: 'Этапы работы',
    title: 'Путь от выбора до ключей',
    /** Home: the three-step «how to choose» block. */
    chooseTitle: 'Как выбрать квартиру',
  },
  lead: {
    eyebrow: 'Заявка',
    title: 'Связаться с отделом продаж',
    subtitle: 'Менеджер ответит на вопросы о квартирах, ценах и записи на просмотр.',
  },
  contactBlock: {
    routeCta: 'Построить маршрут',
    /** Caption of the sales number in the contact block (the whole line is a tel: link). */
    call: 'Позвонить в отдел продаж',
  },
  form: {
    nameOptional: 'Имя (необязательно)',
    namePlaceholder: 'Как к вам обращаться',
    phone: 'Телефон',
    phonePlaceholder: '+373 __ ___ ___',
    email: 'Email',
    emailOptional: 'Email (необязательно)',
    project: 'Проект (необязательно)',
    projectAny: 'Любой проект',
    subject: 'Тема (необязательно)',
    commentPlaceholder: 'Опишите ваш вопрос',
    message: 'Сообщение (необязательно)',
    consent: 'Даю согласие на обработку персональных данных в соответствии с политикой конфиденциальности',
    submit: 'Перезвоните мне',
    submitContact: 'Отправить сообщение',
    submitting: 'Отправляем…',
    successTitle: 'Сообщение отправлено',
    success: 'Спасибо! Менеджер отдела продаж свяжется с вами по указанному номеру.',
    error: 'Не удалось отправить заявку. Попробуйте ещё раз или позвоните нам.',
    /** Static build (no backend): shown under the button before anyone types, followed by the sales number. */
    offlineNote: 'Онлайн-заявки на этой версии сайта пока не принимаются. Позвоните в отдел продаж:',
    /** Static build: shown after a valid submit instead of any success, followed by the sales number. */
    offlineStatus: 'Заявка не отправлена: онлайн-заявки на этой версии сайта пока не принимаются. Позвоните в отдел продаж:',
    errors: {
      phone: 'Укажите номер в формате +373 XX XXX XXX',
      email: 'Проверьте адрес почты или оставьте поле пустым',
      consent: 'Отметьте согласие на обработку персональных данных',
    },
  },
  projectsPage: {
    eyebrow: 'Проекты',
    title: 'Жилые комплексы Pamir Construct',
    /** Document title: the layout's template adds the brand after it. */
    metaTitle: 'Жилые комплексы в Кишинёве',
    subtitle:
      'Строящиеся и сданные дома компании в Кишинёве. Откройте проект, чтобы посмотреть характеристики, фото и расположение.',
    empty: 'В этой категории пока нет проектов.',
    /** Accessible name of the status tabs. */
    filterLabel: 'Проекты по статусу',
    /** The link line at the foot of every project row. */
    cardCta: 'Подробнее о проекте',
  },
  projectDetail: {
    aboutTitle: 'О проекте',
    specsTitle: 'Основные характеристики',
    advantagesTitle: 'Преимущества проекта',
    galleryTitle: 'Галерея',
    floorplansTitle: 'Планировки',
    floorplansSubtitle: 'Выберите тип квартиры. Точные площади и стоимость уточняйте у отдела продаж.',
    locationTitle: 'Расположение',
    nearbyTitle: 'Рядом с домом',
    ctaTitle: 'Хотите узнать о доступных квартирах?',
    ctaSubtitle: 'Оставьте заявку — специалист расскажет о свободных квартирах, планировках и условиях.',
    availableApartments: 'Узнать о свободных квартирах',
    viewFloorplans: 'Посмотреть планировки',
    otherProjects: 'Другие проекты',
    rooms: 'комн.',
    studio: 'Студии',
    room1: '1-комнатные',
    room2: '2-комнатные',
    room3: '3-комнатные',
    room4: '4-комнатные',
    room5plus: '5+ комнат',
    floor: 'Этаж',
    area: 'Площадь',
    sqm: 'м²',
    planLabel: 'Планировка',
    availability: 'Статус',
    available: 'Доступна',
    reserved: 'Забронирована',
    sold: 'Продана',
    statusUnknown: 'Уточняется',
    onRequest: 'Уточняйте',
    priceCta: 'Узнать стоимость',
    leaveRequest: 'Оставить заявку',
    placeholderNote: 'Демо-планировка — будет заменена реальным чертежом.',
    planDialogTitle: 'Планировка',
    close: 'Закрыть',
    prevPlan: 'Предыдущая планировка',
    nextPlan: 'Следующая планировка',
    /** Gallery viewer arrows (followed by the picture's number). */
    prevImage: 'Предыдущее изображение',
    nextImage: 'Следующее изображение',
    /** Corner tag on a schematic (placeholder) plan drawing. */
    planDemoTag: 'Демо',
    /** Plans lead-in on a project with an apartment selector. */
    floorplansSchemeNote: 'Площадь, этаж и цену конкретной квартиры смотрите на схеме комплекса.',
  },
  companyPage: {
    eyebrow: 'О компании',
    title: 'Строим жилые комплексы в Кишинёве',
    historyTitle: 'Коротко о компании',
    factsCompleted: 'Сданные объекты',
    factsConstruction: 'В строительстве',
    factsDistricts: 'Районы',
    approachTitle: 'Как мы работаем',
    approachLead: 'Правила, которым мы следуем в каждом проекте.',
    servicesLink: 'Смотреть услуги',
    qualityTitle: 'Качество и инженерные решения',
    qualityLead:
      'Решения, которые мы применяем в своих домах. Что есть в конкретном комплексе, уточняйте в отделе продаж.',
    projectsTitle: 'Реализованные проекты',
    contactTitle: 'Свяжитесь с отделом продаж',
    contactSubtitle: 'Расскажем о проектах и свободных квартирах, ответим на вопросы о покупке.',
  },
  servicesPage: {
    eyebrow: 'Услуги',
    title: 'Строим дома и помогаем с покупкой',
    subtitle:
      'Полный цикл строительства жилых комплексов и помощь покупателю — от выбора квартиры до получения ключей.',
    buildTitle: 'Строительство',
    buildLead: 'Работы на каждом этапе — от проекта до благоустроенного двора.',
    buyersTitle: 'Покупателям',
    buyersLead: 'Помогаем выбрать квартиру и оформить сделку.',
    stepsTitle: 'Как проходит покупка',
    ctaTitle: 'Задайте вопрос отделу продаж',
    ctaSubtitle: 'Позвоните или напишите нам — расскажем об услугах и проектах.',
  },
  faqPage: {
    eyebrow: 'Покупка квартиры',
    title: 'Вопросы и ответы',
    subtitle: 'Коротко о выборе квартиры, ценах, документах и просмотрах.',
    ctaTitle: 'Не нашли ответ?',
    ctaSubtitle: 'Позвоните в отдел продаж или напишите нам — ответим на ваш вопрос.',
  },
  contactsPage: {
    eyebrow: 'Контакты',
    title: 'Свяжитесь с Pamir Construct',
    subtitle: 'Позвоните в отдел продаж, приезжайте в офис или напишите нам.',
    officeTitle: 'Офис',
    hoursTitle: 'График работы',
    formTitle: 'Написать нам',
    formLead: 'Оставьте телефон и вопрос — менеджер отдела продаж перезвонит вам.',
    social: 'Мы в соцсетях',
    mapTitle: 'Офис на карте',
  },
  privacyPage: {
    eyebrow: 'Документы',
    title: 'Политика конфиденциальности',
    updated: 'Обновлено',
    contents: 'Содержание',
  },
  thankYou: {
    title: 'Спасибо, заявка отправлена',
    subtitle: 'Менеджер отдела продаж перезвонит вам по указанному номеру.',
    /** Static build (no backend): the page never confirms a request it could not receive. */
    offlineTitle: 'Онлайн-заявки пока не принимаются',
    offlineSubtitle: 'На этой версии сайта форма не отправляет данные. Позвоните в отдел продаж — менеджер ответит на ваши вопросы.',
    backHome: 'На главную',
    viewProjects: 'Смотреть проекты',
  },
  notFound: {
    title: 'Страница не найдена',
    subtitle: 'Возможно, в адресе ошибка или страница была перемещена. Начните с главной или перейдите к проектам.',
    backHome: 'На главную',
  },
  footer: {
    tagline: 'Застройщик жилых комплексов в Кишинёве.',
    nav: 'Навигация',
    contacts: 'Контакты',
    office: 'Офис',
    hours: 'График работы',
    rights: 'Все права защищены.',
    privacy: 'Политика конфиденциальности',
    langLabel: 'Язык',
  },
  /** Strings introduced by the architectural redesign (2026-09). */
  design: {
    /** Premium homepage (2026-12). */
    home: {
      /** The hero title in two lines; the second one is set in italic. */
      titleLines: ['Жилые комплексы', 'в Кишинёве'],
      aboutEyebrow: 'О компании',
      projectsEyebrow: 'Проекты',
      selectorEyebrow: 'Выбор квартиры онлайн',
      whyEyebrow: 'Преимущества',
      stepsEyebrow: 'Покупка',
      contactEyebrow: 'Контакты',
      /** The bubble that follows the pointer over a project picture. */
      viewCursor: 'Смотреть',
    },
    render: 'Визуализация',
    photo: 'Фото',
    onImage: 'На изображении',
    moreSubtitle: 'Сданные комплексы Pamir Construct в секторе Ботаника.',
    contactEyebrow: 'Связаться',
    projectsCount: 'проектов',
    menuTitle: 'Навигация',
    call: 'Позвонить',
    backToTop: 'Наверх',
    index: 'Индекс',
    allProjectsShort: 'Все',
    viewGallery: 'Смотреть галерею',
    photos: 'фото',
    skipToContent: 'Перейти к содержанию',
    amenitiesEyebrow: 'Удобства',
    apartmentsEyebrow: 'Квартиры',
    portfolioEyebrow: 'Портфолио',
    /**
     * Connective copy for the filled layout gaps (client decision 2026-09-30,
     * DESIGN-SYSTEM §3). General lines only: no figures, dates or claims about
     * a project. Facts shown beside them come from src/content.
     */
    fill: {
      /** Beside «Путь от выбора до ключей»: the services buyer path. */
      stepsNote: 'Покупка квартиры проходит шаг за шагом, и на каждом этапе вам помогают специалисты компании.',
      contacts: {
        nextTitle: 'Что дальше',
        next: [
          'Связываемся с вами и уточняем, что вас интересует.',
          'Подбираем подходящие варианты и показываем доступные планировки.',
          'Согласуем удобное время просмотра квартиры или объекта.',
        ],
      },
      privacy: {
        lead: 'Какие данные мы получаем через формы на сайте, для чего их используем и какие права у вас есть.',
      },
    },
  },
  /** /demo — one link to every section and feature, for showing the site. */
  demoHub: {
    metaTitle: 'Обзор сайта',
    eyebrow: 'Обзор сайта',
    title: 'Весь сайт по одной ссылке',
    subtitle:
      'Разделы и новые функции Pamir Construct в том порядке, в каком их удобно смотреть. Данные о квартирах и ценах — демонстрационные.',
    sections: {
      home: 'Главная страница',
      site: 'Разделы сайта',
      selector: 'Выбор квартиры',
      tools: 'Расчёты и подбор',
      variants: 'Варианты',
    },
    items: {
      homeHero: { title: 'Первый экран', text: 'Визуализация проекта, кто мы и где строим, телефон отдела продаж.' },
      homeProjects: { title: 'Наши проекты', text: 'Строящиеся дома первыми, затем сданные.' },
      homeSelector: { title: 'Выбор квартиры онлайн', text: 'Интерактивная схема комплекса — вход в выбор квартиры.' },
      homeAbout: { title: 'О компании', text: 'Коротко о компании и её объекты в цифрах.' },
      homeWhy: { title: 'Почему Pamir Construct', text: 'Почему выбирают Pamir Construct.' },
      homeSteps: { title: 'Как выбрать квартиру', text: 'Три шага выбора квартиры.' },
      homeContact: { title: 'Связаться', text: 'Форма заявки и телефон отдела продаж.' },
      catalog: { title: 'Проекты', text: 'Все жилые комплексы Pamir Construct.' },
      project: { title: 'Страница проекта', text: 'Botanic Star 2 — блоки 3 и 4: описание, выбор квартиры, калькулятор.' },
      company: { title: 'О компании', text: 'Отдельная страница о компании.' },
      services: { title: 'Услуги', text: 'Строительство, генеральный подряд и другие услуги.' },
      faq: { title: 'Вопросы и ответы', text: 'Ответы на частые вопросы покупателей.' },
      contacts: { title: 'Контакты', text: 'Телефоны, адрес офиса, график работы и карта.' },
      news: { title: 'Новости', text: 'Ссылка на раздел есть в подвале сайта. Публикации — демонстрационные.' },
      selector: { title: 'Шаг 1 — корпус', text: 'Схема комплекса: наведите или нажмите на корпус.' },
      building: { title: 'Шаг 2 — этаж', text: 'Фасад блока 3: этажи с количеством свободных квартир.' },
      floor: { title: 'Шаг 3 — квартира', text: 'План 7-го этажа: статусы и список квартир.' },
      apartment: { title: 'Страница квартиры', text: 'Квартира №47: 2D-план, цена, скачивание планировки.' },
      calculator: { title: 'Калькулятор стоимости', text: 'Стоимость по параметрам и пример расчёта рассрочки.' },
      recommend: { title: 'Подбор квартиры', text: 'Бюджет, комнаты, площадь, этаж — и подходящие квартиры.' },
      themeCurrent: { title: 'Тема Emerald & Brass', text: 'Текущая тема сайта: глубокий зелёный, светлые разделы и латунь. Вернуться к ней.' },
      themeGreen: { title: 'Тема Deep Green', text: 'Предыдущая зелёная версия сайта.' },
      themeDark: { title: 'Тема Premium Dark', text: 'Первая тёмная версия сайта.' },
      themeWarm: { title: 'Тема Warm Architectural', text: 'Светлая тёплая версия того же сайта.' },
      themeStone: { title: 'Тема Modern Stone', text: 'Светлая каменно-зелёная версия.' },
      otherLocale: { title: 'Румынская версия', text: 'Тот же сайт на румынском языке.' },
    },
  },
  /** Apartment selector, calculators, recommendations — see src/i18n/dictionaries/inventory. */
  inventory: inventoryRu,
  /** News section — see src/i18n/dictionaries/news. */
  news: newsRu,
};

export type Dictionary = typeof ru;
