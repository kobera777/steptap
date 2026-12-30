/**
 * Январские интенсивы — цветной блок над расписанием (/schedule).
 * Данные — с афиши владельца. Фигуры — картинка public/intensives/january-2027.webp:
 * её колонки совпадают с порядком дней ниже, менять их нужно вместе.
 *
 * Когда интенсивы пройдут: showIntensives = false — блок исчезнет с сайта.
 */
export const showIntensives = true;

export type IntensiveDay = {
  day: number;
  /** Нет названия — в этот день интенсива нет. */
  title?: string;
  time?: string;
  /** Цвет капсулы: --intensive-… в app/styles/tokens.css. */
  color: "blue" | "orange" | "magenta" | "graphite" | "green" | "violet" | "red";
};

export const intensives = {
  kicker: "4–10 ЯНВАРЯ",
  title: ["ШЕСТЬ", "ИНТЕНСИВОВ"],
  image: "/intensives/january-2027.webp",
  decor: "/intensives/new-year-2027.webp",
  days: [
    { day: 4, title: "Буткемп", time: "12:00", color: "blue" },
    { day: 5, title: "Латина", time: "14:00", color: "orange" },
    { day: 6, title: "Бёдра", time: "12:00", color: "magenta" },
    { day: 7, color: "graphite" },
    { day: 8, title: "Dancehall", time: "12:00", color: "green" },
    { day: 9, title: "Руки", time: "12:00", color: "violet" },
    { day: 10, title: "Секрет", time: "??:??", color: "red" },
  ] satisfies IntensiveDay[] as IntensiveDay[],
  legend: [
    { mark: "ring", date: "с 4-го", text: "персональные занятия" },
    { mark: "dot", date: "с 11-го", text: "регулярные группы" },
  ],
};
