"use client";

import { usePathname } from "next/navigation";

import { Navigation } from "@/components/Navigation/Navigation";
import type { Dictionary } from "@/i18n/getDictionary";
import type { Locale } from "@/i18n/locales";

/**
 * Пункти головного меню з позначкою поточної сторінки. «Компетенції» — якір на головній,
 * тому поточною сторінкою не позначається. «Роботи» активні також на сторінці кейса.
 */
export function MainNavigation({ locale, text }: { locale: Locale; text: Dictionary }) {
  // другий сегмент адреси — сторінка; порожній — головна
  const page = usePathname().split("/")[2] || "home";

  const items = [
    // на самій головній — звичайні якорі: браузер прокручує сам, без маршрутизатора
    { id: "home", href: page === "home" ? "#top" : `/${locale}`, label: text.nav.home },
    { id: "expertise", href: page === "home" ? "#expertise" : `/${locale}#expertise`, label: text.nav.expertise },
    { id: "works", href: `/${locale}/works`, label: text.nav.work },
    { id: "about", href: `/${locale}/about`, label: text.nav.about },
    { id: "contact", href: `/${locale}/contact`, label: text.nav.contact },
  ];

  return <Navigation items={items} activeId={page} label={text.aria.nav} menuLabel={text.nav.menu} />;
}
