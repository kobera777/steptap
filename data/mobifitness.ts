/**
 * MobiFitness — учётная система школы. Отсюда берутся виджеты на сайте:
 * расписание, личный кабинет и магазин. Данные в них живые: меняете в
 * MobiFitness — меняется и в приложении, и на сайте.
 *
 * Значения — из панели MobiFitness: Виджеты → … → «Код виджета».
 */
export const mobifitness = {
  scriptUrl: "https://mobifitness.ru/personal-widget/js/code.js",
  domain: "mobifitness.ru",
  /** Код клиента STEP TAP. */
  code: "799068",
  /** Клуб (локация): STEP TAP., Екатеринбург. */
  club: "9730",
  version: "v6",
  language: "ru",
};

export type MobifitnessWidgetType = "schedule" | "personal" | "shop";

/** Суффикс id из кода виджета и прямая ссылка на тот же виджет. */
export const mobifitnessWidgets: Record<
  MobifitnessWidgetType,
  { suffix: string; directUrl: string; title: string }
> = {
  schedule: {
    suffix: "of9",
    directUrl: "https://r799068.mobi.fitness/?club=9730",
    title: "Расписание",
  },
  personal: {
    suffix: "xxy",
    directUrl: "https://lk799068.mobi.fitness/?club=9730",
    title: "Личный кабинет",
  },
  shop: {
    suffix: "ffj",
    directUrl: "https://s799068.mobi.fitness/?club=9730",
    title: "Магазин",
  },
};

/**
 * Онлайн-магазин на странице «Цены». Абонементы, цены и способы оплаты
 * приходят из MobiFitness. false — временно спрятать блок с сайта.
 */
export const onlineShopEnabled = false;
