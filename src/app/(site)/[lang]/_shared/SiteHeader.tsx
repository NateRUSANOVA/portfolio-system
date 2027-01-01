import type { Dictionary } from "@/i18n/getDictionary";
import type { Locale } from "@/i18n/locales";

import { LocaleSwitcher } from "./LocaleSwitcher";
import { MainNavigation } from "./MainNavigation";
import { HeaderBackdrop } from "./HeaderBackdrop";
import { hasContacts, SiteContacts } from "./SiteContacts";

/**
 * Спільна шапка всіх сторінок: закріплена вгорі (обгортка в `layout.tsx`). На самому верху прозора,
 * після прокручування під нею зʼявляється суцільний фон (`HeaderBackdrop`).
 * До `lg` — кнопка меню та мови. Від `lg` — також швидкі контакти й тонка лінія під рядом.
 * Горизонтальне меню — від `xl`: на 1024 px пункти всіх мов в один ряд не вміщаються.
 * Шар не перехоплює натискання: їх приймає лише його вміст.
 * Клас `site-header` виводить шапку з переходу між сторінками (`globals.css`).
 */
export function SiteHeader({ locale, text }: { locale: Locale; text: Dictionary }) {
  return (
    <header className="site-header pointer-events-none absolute inset-x-0 top-0 px-gutter-sm py-4 md:px-gutter-md lg:px-gutter-lg lg:py-2">
      <HeaderBackdrop />
      <div
        id="navigation"
        className="pointer-events-auto relative mx-auto flex max-w-content items-start justify-between gap-4 lg:items-center lg:pb-2"
      >
        <MainNavigation locale={locale} text={text} />
        <div className="flex items-center gap-2">
          {hasContacts && (
            <div className="hidden lg:block">
              <SiteContacts text={text} compact />
            </div>
          )}
          <LocaleSwitcher locale={locale} label={text.aria.language} />
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 hidden h-px bg-linear-to-r from-ink-muted via-line to-transparent lg:block" />
      </div>
    </header>
  );
}
