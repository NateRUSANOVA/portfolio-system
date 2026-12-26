import { Navigation } from "@/components/Navigation/Navigation";
import type { Dictionary } from "@/i18n/getDictionary";
import type { Locale } from "@/i18n/locales";

import { LocaleSwitcher } from "./LocaleSwitcher";
import { hasContacts, SiteContacts } from "./SiteContacts";

/**
 * Пункти меню: ведуть на секції головної, тому працюють з будь-якої сторінки (docs/layout.md).
 * «Роботи» (`work`) приховано, доки немає кейсів.
 */
const sections = ["expertise", "about", "contact"] as const;

/**
 * Спільна шапка всіх сторінок: меню, мови та швидкі контакти (під меню, від `md`).
 * Лежить прозорим шаром поверх верху сторінки й прокручується разом із нею. До `md` — один рядок
 * угорі; від `md` — шар заввишки з перший екран: меню на тонкій лінії праворуч, мови внизу.
 * Шар не перехоплює натискання: їх приймають лише його вміст.
 */
export function SiteHeader({ locale, text }: { locale: Locale; text: Dictionary }) {
  const navItems = sections.map((id) => ({ id, href: `/${locale}#${id}`, label: text.nav[id] }));
  const languages = <LocaleSwitcher locale={locale} label={text.aria.language} />;

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-20 px-gutter-sm pt-4 md:h-svh md:min-h-screen-min md:p-0">
      <div
        id="navigation"
        className="pointer-events-auto relative flex items-start justify-between gap-4 md:absolute md:top-3/10 md:right-gutter-md md:bottom-1/6 md:block md:py-2 lg:right-gutter-lg"
      >
        <div aria-hidden className="absolute inset-y-0 left-4 hidden w-2 justify-center md:flex">
          <div className="w-px bg-linear-to-b from-ink-muted via-line to-transparent" />
        </div>
        <Navigation items={navItems} label={text.aria.nav} menuLabel={text.nav.menu} />
        <div className="md:hidden">{languages}</div>
        {hasContacts && (
          <div className="relative hidden pt-6 pl-6 md:block">
            <SiteContacts text={text} />
          </div>
        )}
      </div>

      <div className="pointer-events-auto hidden md:absolute md:right-gutter-md md:bottom-gutter-md md:block lg:right-gutter-lg lg:bottom-gutter-lg">
        {languages}
      </div>
    </header>
  );
}
