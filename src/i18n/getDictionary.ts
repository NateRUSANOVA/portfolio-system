import en from "./dictionaries/en.json";
import fr from "./dictionaries/fr.json";
import uk from "./dictionaries/uk.json";
import type { Locale } from "./locales";

/** Англійська — база: якщо в іншій мові бракує ключа, перевірка типів не пройде. */
export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = { fr, en, uk };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
