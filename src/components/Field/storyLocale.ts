import type { Locale } from "@/i18n/locales";

/** Перемикач мови прикладу для історій полів форми. */
export const localeArgType = {
  name: "locale (мова прикладу)",
  control: { type: "select" as const, labels: { fr: "FR", en: "EN", uk: "UA" } },
  options: ["fr", "en", "uk"] satisfies Locale[],
};
