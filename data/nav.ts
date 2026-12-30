/**
 * Меню сайта — единственное место, где оно задаётся.
 * Отсюда берут пункты общая шапка (SiteHeader), подвал (SiteFooter) и sitemap.
 */
export type NavItem = {
  href: string;
  label: string;
};

/** Главное меню страниц (все, кроме главной — у неё своя шапка). */
export const mainNav: NavItem[] = [
  { href: "/", label: "ГЛАВНАЯ" },
  { href: "/about", label: "О ШКОЛЕ" },
  { href: "/directions", label: "НАПРАВЛЕНИЯ" },
  { href: "/classes", label: "ЗАНЯТИЯ" },
  { href: "/schedule", label: "РАСПИСАНИЕ" },
  { href: "/prices", label: "ЦЕНЫ" },
  { href: "/gallery", label: "ГАЛЕРЕЯ" },
  { href: "/rental", label: "АРЕНДА" },
  { href: "/contacts", label: "КОНТАКТЫ" },
  { href: "/account", label: "ЛИЧНЫЙ КАБИНЕТ" },
];

/** Пункт меню главной: может иметь вложенный список. */
export type HomeNavItem = NavItem & { children?: NavItem[] };

/** Меню главной страницы (у неё своя шапка с выпадающими списками). */
export const homeNav: HomeNavItem[] = [
  { href: "/about", label: "О ШКОЛЕ" },
  { href: "/directions", label: "НАПРАВЛЕНИЯ" },
  { href: "/classes", label: "ЗАНЯТИЯ" },
  { href: "/schedule", label: "РАСПИСАНИЕ" },
  { href: "/prices", label: "ЦЕНЫ" },
  { href: "/gallery", label: "ГАЛЕРЕЯ" },
  { href: "/rental", label: "АРЕНДА" },
  { href: "/contacts", label: "КОНТАКТЫ" },
];

/** Личный кабинет: иконка в шапке и отдельный пункт мобильного меню. */
export const accountNav: NavItem = { href: "/account", label: "ЛИЧНЫЙ КАБИНЕТ" };

/**
 * Юридические документы — ссылки в подвале на всех страницах и в sitemap.
 * Политика конфиденциальности добавится сюда, когда владелец пришлёт текст.
 */
export const legalNav: NavItem[] = [{ href: "/offer", label: "Публичная оферта" }];
