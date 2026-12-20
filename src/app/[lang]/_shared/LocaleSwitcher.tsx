"use client";

import { LanguageSwitcher } from "@/components/LanguageSwitcher/LanguageSwitcher";
import { localeCookie, locales, type Locale } from "@/i18n/locales";

const oneYear = 60 * 60 * 24 * 365;

function remember(code: string) {
  document.cookie = `${localeCookie}=${code}; path=/; max-age=${oneYear}; samesite=lax`;
}

/** Перемикач мов головної: веде на `/{мова}` і запамʼятовує вибір. */
export function LocaleSwitcher({ locale, label }: { locale: Locale; label: string }) {
  return (
    <LanguageSwitcher
      options={locales.map((item) => ({ ...item, href: `/${item.code}` }))}
      activeCode={locale}
      label={label}
      onSelect={remember}
    />
  );
}
