import { Cormorant_Garamond, Manrope } from "next/font/google";

/*
 * Шрифти сайту та Storybook. Підмножини latin + latin-ext покривають FR та EN,
 * cyrillic + cyrillic-ext — UA (зокрема є, і, ї, ґ, ₴).
 * Апостроф в українських текстах пишемо як ’ (U+2019): символу U+02BC у Manrope немає.
 */
const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  // курсив потрібен для фінального слова філософії
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  variable: "--font-manrope",
  display: "swap",
});

/** Класи, які вмикають змінні шрифтів; ставляться на <html>. */
export const fontVariableClasses = [cormorant.variable, manrope.variable];
