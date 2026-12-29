"use client";

import { usePathname } from "next/navigation";

import { LanguageSwitcher } from "@/components/LanguageSwitcher/LanguageSwitcher";
import { localeCookie, locales, type Locale } from "@/i18n/locales";

const oneYear = 60 * 60 * 24 * 365;

function remember(code: string) {
  document.cookie = `${localeCookie}=${code}; path=/; max-age=${oneYear}; samesite=lax`;
}

/** Перемикач мов: веде на ту саму сторінку іншою мовою (`/fr/…` → `/en/…`) і запамʼятовує вибір. */
export function LocaleSwitcher({ locale, label }: { locale: Locale; label: string }) {
  // перший сегмент адреси — мова, решта — сторінка, яку треба зберегти
  const page = usePathname().split("/").slice(2).map((part) => `/${part}`).join("");

  return (
    <LanguageSwitcher
      options={locales.map((item) => ({ ...item, href: `/${item.code}${page}` }))}
      activeCode={locale}
      label={label}
      onSelect={remember}
    />
  );
}
