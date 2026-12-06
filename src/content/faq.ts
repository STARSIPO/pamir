import type { FaqItem } from './types';

/**
 * FAQ. Answers are short and honest; final wording — and any specific
 * figures — must be confirmed by the owner before launch. Mortgage and other
 * payment schemes are not promised: the answer sends the buyer to the sales
 * team, which knows what a given complex and bank allow.
 */
export const faq: FaqItem[] = [
  {
    q: { ru: 'Как выбрать квартиру?', ro: 'Cum aleg un apartament?' },
    a: {
      ru: 'Расскажите менеджеру о бюджете, районе и количестве комнат — он подберёт варианты и покажет планировки.',
      ro: 'Spuneți-i managerului bugetul, zona dorită și numărul de camere — vă va propune variante și vă va arăta planurile.',
    },
  },
  {
    q: { ru: 'Какие квартиры сейчас доступны?', ro: 'Ce apartamente sunt disponibile acum?' },
    a: {
      ru: 'Список свободных квартир меняется. Позвоните в отдел продаж или оставьте заявку — вам назовут доступные варианты в нужном комплексе.',
      ro: 'Lista apartamentelor libere se schimbă. Sunați la departamentul de vânzări sau lăsați o cerere — veți afla variantele disponibile în complexul dorit.',
    },
  },
  {
    q: { ru: 'Можно ли купить квартиру в ипотеку?', ro: 'Pot cumpăra apartamentul cu credit ipotecar?' },
    a: {
      ru: 'Условия оплаты, в том числе возможность ипотеки, зависят от объекта и банка. Уточните их у менеджера отдела продаж.',
      ro: 'Condițiile de plată, inclusiv posibilitatea unui credit ipotecar, depind de obiect și de bancă. Aflați detaliile de la managerul departamentului de vânzări.',
    },
  },
  {
    q: { ru: 'Какие документы нужны для покупки?', ro: 'Ce acte sunt necesare pentru cumpărare?' },
    a: {
      ru: 'Удостоверение личности, а при покупке в кредит — документы, которые запросит банк. Полный список подготовит менеджер.',
      ro: 'Actul de identitate, iar la cumpărarea cu credit — actele cerute de bancă. Lista completă o pregătește managerul.',
    },
  },
  {
    q: { ru: 'Есть ли парковочные места?', ro: 'Există locuri de parcare?' },
    a: {
      ru: 'В ряде комплексов есть подземная парковка. Наличие и стоимость мест уточняйте по конкретному объекту.',
      ro: 'Unele complexe au parcare subterană. Disponibilitatea și prețul locurilor le aflați pentru fiecare obiect.',
    },
  },
  {
    q: { ru: 'Что входит в комплектацию квартиры?', ro: 'Ce include finisajul apartamentului?' },
    a: {
      ru: 'Это зависит от комплекса и типа квартиры. Точный состав отделки и инженерных систем назовут в отделе продаж.',
      ro: 'Depinde de complex și de tipul apartamentului. Componența exactă a finisajelor și a sistemelor inginerești o aflați la departamentul de vânzări.',
    },
  },
  {
    q: { ru: 'Как узнать актуальную стоимость?', ro: 'Cum aflu prețul actual?' },
    a: {
      ru: 'Цены меняются, поэтому актуальную стоимость называет менеджер. Оставьте заявку — вам перезвонят и назовут цену выбранной квартиры.',
      ro: 'Prețurile se schimbă, de aceea prețul actual îl comunică managerul. Lăsați o cerere — veți fi sunat și veți afla prețul apartamentului ales.',
    },
  },
  {
    q: { ru: 'Как записаться на просмотр?', ro: 'Cum mă programez la vizionare?' },
    a: {
      ru: 'Позвоните в отдел продаж или оставьте заявку на сайте — менеджер согласует с вами удобное время.',
      ro: 'Sunați la departamentul de vânzări sau lăsați o cerere pe site — managerul stabilește cu dvs. o oră convenabilă.',
    },
  },
  {
    q: { ru: 'Где находится отдел продаж?', ro: 'Unde se află departamentul de vânzări?' },
    a: {
      ru: 'В Кишинёве: ул. Дечебал 139/5, офис 1. График работы — в разделе «Контакты».',
      ro: 'În Chișinău, str. Decebal 139/5, oficiul 1. Programul de lucru este în secțiunea „Contacte”.',
    },
  },
  {
    q: { ru: 'Какие дома уже сданы?', ro: 'Ce blocuri sunt deja finalizate?' },
    a: {
      ru: 'Botanic Star, Botanic Park и блоки 1–2 квартала Botanic Star 2. Подробнее о каждом — в разделе «Проекты».',
      ro: 'Botanic Star, Botanic Park și blocurile 1–2 ale cvartalului Botanic Star 2. Detalii despre fiecare — în secțiunea „Proiecte”.',
    },
  },
];
