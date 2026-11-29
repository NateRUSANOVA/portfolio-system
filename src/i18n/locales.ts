/** Коди мов в URL та `<html lang>`; `label` — напис у перемикачі, `name` — назва мови нею самою. */
export const locales = [
  { code: "fr", label: "FR", name: "Français" },
  { code: "en", label: "EN", name: "English" },
  { code: "uk", label: "UA", name: "Українська" },
] as const;

export type Locale = (typeof locales)[number]["code"];

/** Для відвідувачів без збереженого вибору та без відповідної мови браузера. */
export const defaultLocale: Locale = "fr";

/** Cookie, у якому запамʼятовується вибрана мова. */
export const localeCookie = "lang";

export function isLocale(value: string | undefined): value is Locale {
  return locales.some((locale) => locale.code === value);
}
