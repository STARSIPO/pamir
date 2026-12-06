import type { Localized } from './types';

/*
 * ── Company page (/company) ─────────────────────────────────────────────
 * "About company" content — rewritten from the old site, not copied verbatim.
 */

/**
 * The short story beside the key facts. Facts only from src/content/projects.ts:
 * Botanic Star named the "Botanic" line; blocks 3–4 are the final blocks of
 * Botanic Star 2; Eco House stands in Telecentru. Update the second paragraph
 * when a project changes status.
 */
export const companyStory: Localized[] = [
  {
    ru: 'Pamir Construct — строительная компания из Кишинёва. Мы ведём жилой проект целиком: проектируем дом, строим его, благоустраиваем двор и сдаём дом в эксплуатацию.',
    ro: 'Pamir Construct este o companie de construcții din Chișinău. Realizăm proiectul rezidențial de la început până la sfârșit: proiectăm blocul, îl construim, amenajăm curtea și îl dăm în exploatare.',
  },
  {
    ru: 'Botanic Star дал название целой линейке наших проектов в секторе Ботаника. Сейчас мы достраиваем квартал Botanic Star 2 и строим Eco House на Телецентре.',
    ro: 'Botanic Star a dat numele unei întregi linii de proiecte ale noastre din sectorul Botanica. Acum finalizăm cvartalul Botanic Star 2 și construim Eco House la Telecentru.',
  },
];

export interface ApproachItem {
  title: Localized;
  text: Localized;
}

/**
 * How the company works — the former principles and the homepage advantages
 * merged into one list without repeats.
 */
export const approach: ApproachItem[] = [
  {
    title: { ru: 'Полный цикл', ro: 'Ciclu complet' },
    text: {
      ru: 'Проектирование, строительство и благоустройство — под единой ответственностью компании.',
      ro: 'Proiectarea, construcția și amenajarea — sub responsabilitatea unică a companiei.',
    },
  },
  {
    title: { ru: 'Контроль качества', ro: 'Controlul calității' },
    text: {
      ru: 'Проверяем материалы и работы на каждом этапе — от фундамента до отделки.',
      ro: 'Verificăm materialele și lucrările la fiecare etapă — de la fundație până la finisaje.',
    },
  },
  {
    title: { ru: 'Продуманные планировки', ro: 'Planuri bine gândite' },
    text: {
      ru: 'Функциональные квартиры, в которых удобно жить каждый день.',
      ro: 'Apartamente funcționale, comode pentru viața de zi cu zi.',
    },
  },
  {
    title: { ru: 'Соблюдение сроков', ro: 'Respectarea termenelor' },
    text: {
      ru: 'Планируем работы так, чтобы сдавать дома в согласованные сроки.',
      ro: 'Planificăm lucrările astfel încât să predăm blocurile în termenele convenite.',
    },
  },
];

export interface QualityGroup {
  title: Localized;
  items: { icon: string; label: Localized }[];
}

/**
 * Engineering and material solutions, copied from the homepage quality block
 * (content/home.ts `qualityFeatures`) and grouped. They describe the
 * company's general approach: what a given complex has is confirmed per
 * project by the sales team (the lead says so).
 */
export const qualityGroups: QualityGroup[] = [
  {
    title: { ru: 'Конструкции и инженерия', ro: 'Structură și inginerie' },
    items: [
      { icon: 'seismic', label: { ru: 'Сейсмостойкие конструкции', ro: 'Structuri antiseismice' } },
      { icon: 'insulation', label: { ru: 'Теплоизоляция', ro: 'Izolație termică' } },
      { icon: 'heating', label: { ru: 'Автономное отопление', ro: 'Încălzire autonomă' } },
      { icon: 'warm-floor', label: { ru: 'Тёплые полы', ro: 'Pardoseli calde' } },
    ],
  },
  {
    title: { ru: 'Дом и двор', ro: 'Blocul și curtea' },
    items: [
      { icon: 'facade', label: { ru: 'Качественные фасады', ro: 'Fațade de calitate' } },
      { icon: 'closed-yard', label: { ru: 'Закрытые дворы', ro: 'Curți închise' } },
      { icon: 'parking', label: { ru: 'Подземные парковки', ro: 'Parcări subterane' } },
      { icon: 'video', label: { ru: 'Видеонаблюдение', ro: 'Supraveghere video' } },
    ],
  },
];
