/**
 * Цены школы STEP TAP.
 *
 * ЕДИНСТВЕННОЕ место, где задаются суммы: страница /prices и блок на главной
 * берут данные отсюда. Меняете число здесь — меняется на сайте.
 * Источник: таблица «STEP TAP — ПОЛНЫЙ ПРАЙС» (вкладка «Полный прайс»).
 */

/** Форматирует 7600 → «7 600 ₽» (неразрывный пробел, как принято в русской типографике). */
export function rub(sum: number) {
  return `${sum.toLocaleString("ru-RU").replace(/ /g, " ")} ₽`;
}

/* ==================================================
   ГРУППОВЫЕ ЗАНЯТИЯ
   ================================================== */

export type GroupPlan = {
  /** Название: «4 занятия», «8 занятий»… */
  title: string;
  /** Сколько занятий входит в абонемент. */
  lessons: number;
  /** Полная стоимость абонемента в рублях. */
  total: number;
  /** Надпись над названием: для кого этот абонемент. */
  label: string;
  /** true — карточка выделяется (тёмная). */
  featured?: boolean;
};

/**
 * Разовое занятие — точка отсчёта, а не абонемент. Все выгоды на странице
 * считаются относительно него, поэтому оно вынесено отдельно: поменяете
 * здесь 950 — пересчитаются и проценты, и рубли экономии, и цена пробного.
 *
 * Источник: лицевая сторона прайс-листа, раздел «Групповые занятия»;
 * 950 ₽ — решение владельца от 11.10.2026 (было 1100 ₽).
 */
export const singleLesson = { title: "Разовое занятие", total: 950 };

/**
 * Абонементы. Цена за занятие не записана руками — считается из lessons и total.
 * Иначе однажды два числа разойдутся, и заметить это будет некому.
 */
export const groupPlans: GroupPlan[] = [
  {
    title: "4 занятия",
    lessons: 4,
    total: 3400,
    label: "ПОЗНАКОМИТЬСЯ С ФОРМАТОМ",
  },
  {
    title: "8 занятий",
    lessons: 8,
    total: 5600,
    label: "ДЛЯ РЕГУЛЯРНЫХ ЗАНЯТИЙ",
    featured: true,
  },
  {
    title: "12 занятий",
    lessons: 12,
    total: 8000,
    label: "ПРОДОЛЖАТЬ В СВОЁМ РИТМЕ",
  },
  {
    title: "16 занятий",
    lessons: 16,
    total: 9600,
    label: "МИНИМАЛЬНАЯ ЦЕНА ЗА УРОК",
  },
];

/** true — цена занятия в абонементе округлена (8 000 / 12), рядом ставим «≈». */
export function isApproximate(plan: GroupPlan) {
  return plan.total % plan.lessons !== 0;
}

/**
 * Первое занятие: без абонемента — 475 ₽ (−50 % от разового посещения),
 * при покупке абонемента — бесплатно (условие владельца, 11.10.2026).
 */
export const firstLesson = { price: 475 };

/** Цена одного занятия внутри абонемента. */
export function perLesson(plan: GroupPlan) {
  return Math.round(plan.total / plan.lessons);
}

/* ==================================================
   ИНДИВИДУАЛЬНЫЕ ЗАНЯТИЯ
   ================================================== */

export type IndividualPack = { lessons: number; total: number };

export type IndividualTier = {
  /** Категория тренера. */
  category: string;
  /** Разовое занятие. */
  single: number;
  /** Абонементы: количество занятий и полная сумма. */
  packs: IndividualPack[];
};

/**
 * Цена одного занятия в абонементе — считается, а не пишется руками.
 * Раньше она стояла рядом числом: стоило поменять сумму, и два числа
 * начинали противоречить друг другу, а заметить это было некому.
 */
export function packPerLesson(pack: IndividualPack) {
  return Math.round(pack.total / pack.lessons);
}

export const individualTiers: IndividualTier[] = [
  {
    category: "Тренер",
    single: 2000,
    packs: [
      { lessons: 4, total: 7600 },
      { lessons: 8, total: 14400 },
      { lessons: 12, total: 21000 },
    ],
  },
  {
    category: "Топ-тренер",
    single: 2500,
    packs: [
      { lessons: 4, total: 9600 },
      { lessons: 8, total: 18400 },
      { lessons: 12, total: 27000 },
    ],
  },
  {
    category: "Мастер-тренер",
    single: 3000,
    packs: [
      { lessons: 4, total: 11400 },
      { lessons: 8, total: 21600 },
      { lessons: 12, total: 31200 },
    ],
  },
  {
    category: "VIP-тренер",
    single: 3500,
    packs: [
      { lessons: 4, total: 13400 },
      { lessons: 8, total: 25600 },
      { lessons: 12, total: 37200 },
    ],
  },
  {
    category: "Премиум",
    single: 4000,
    packs: [
      { lessons: 4, total: 15200 },
      { lessons: 8, total: 29600 },
      { lessons: 12, total: 42000 },
    ],
  },
];

/* ==================================================
   АРЕНДА ЗАЛОВ
   ================================================== */

export type HallRate = {
  time: string;
  /** Цена за час: большой, средний, маленький зал. */
  big: number;
  medium: number;
  small: number;
};

/** Формат: преподаватель + 1–2 ученика, до 3 человек в зале. */
export const rentalIndividual: HallRate[] = [
  { time: "Будни до 13:00", big: 700, medium: 600, small: 500 },
  { time: "Будни после 13:00", big: 1000, medium: 800, small: 600 },
  { time: "Выходные, любое время", big: 1000, medium: 1000, small: 600 },
];

export type GroupHallRate = {
  time: string;
  /** null — аренда в это время не предоставляется. */
  price: number | null;
  status: string;
};

/** Формат: преподаватель + 3 и более учеников, от 4 человек в зале. */
export const rentalGroup: GroupHallRate[] = [
  { time: "Будни, дневное время", price: 1800, status: "По согласованию" },
  { time: "Будни, вечернее время", price: null, status: "Не предоставляется" },
  { time: "Выходные, любое время", price: 2200, status: "По согласованию" },
];

/** Аренда под мероприятия — только большой зал, цена за час. */
export const rentalEvent: GroupHallRate[] = [
  { time: "Большой зал", price: 4000, status: "По согласованию" },
];

/* ==================================================
   ЗАЛЫ — ФОТОГРАФИИ
   ================================================== */

export type Hall = {
  name: string;
  /** Короткое описание: площадь, оборудование. */
  description: string;
  photo: string;
  alt: string;
  /** Короткий ролик вместо фото: играет сам, без звука, по кругу.
   *  `photo` тогда служит кадром-заставкой, пока видео грузится. */
  video?: string;
};

/**
 * У всех трёх залов — настоящие ролики (public/video); `photo` — кадр
 * из ролика, который виден, пока видео грузится.
 */
export const halls: Hall[] = [
  {
    name: "Большой зал",
    description: "Для групповых занятий, мастер-классов и встреч.",
    photo: "/video/bolshoy-zal-poster.webp",
    video: "/video/bolshoy-zal.mp4",
    alt: "Большой зал школы STEP TAP",
  },
  {
    name: "Средний зал",
    description: "Для небольших групп и репетиций.",
    photo: "/video/sredniy-zal-poster.webp",
    video: "/video/sredniy-zal.mp4",
    alt: "Средний зал школы STEP TAP",
  },
  {
    name: "Маленький зал",
    description: "Для индивидуальных занятий и работы над движениями.",
    photo: "/video/malyy-zal-poster.webp",
    video: "/video/malyy-zal.mp4",
    alt: "Маленький зал школы STEP TAP",
  },
];
