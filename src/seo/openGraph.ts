import type { Metadata } from "next";

import type { Locale } from "@/i18n/locales";

/** Тимчасова картинка для соцмереж (`public/og.jpg`, 1200×630), доки немає погодженої. */
const placeholder = { url: "/og.jpg", width: 1200, height: 630 };

const ogLocales: Record<Locale, string> = { fr: "fr_FR", en: "en_US", uk: "uk_UA" };

/**
 * Теги Open Graph сторінки. Next.js не зливає `openGraph` сторінки з layout, а замінює,
 * тому кожна сторінка з власною назвою викликає цю функцію.
 */
export function openGraph(
  locale: Locale,
  title: string,
  description?: string,
  image?: { url: string; alt?: string },
): Metadata["openGraph"] {
  return { type: "website", locale: ogLocales[locale], title, description, images: [image ?? placeholder] };
}
