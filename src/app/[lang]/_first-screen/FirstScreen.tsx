import { Navigation } from "@/components/Navigation/Navigation";
import { QuickContacts, type QuickContactId } from "@/components/QuickContacts/QuickContacts";
import type { Dictionary } from "@/i18n/getDictionary";
import type { Locale } from "@/i18n/locales";

import { LocaleSwitcher } from "../_shared/LocaleSwitcher";
import { Portrait } from "./Portrait";
import { IceGlassCta } from "./IceGlassCta";
import { RichText } from "./RichText";

/**
 * Пункти меню: кожен додається разом зі своєю секцією (docs/homepage.md, розділ 5).
 * Поки секцій немає, меню не показується; «Роботи» (`work`) приховано, доки немає кейсів.
 */
const sections: ReadonlyArray<"expertise" | "about" | "contact"> = ["expertise", "about"];
/**
 * Швидкі контакти приховано, поки немає справжніх адрес: вони не мають вести на неіснуючий #contact.
 * Увімкнути перед публікацією форми (docs/homepage.md, розділ 6.6).
 */
const showQuickContacts = false;
/**
 * CTA веде на #contact, якого ще немає (секція Contact — сесії 8 і 10). Поки його немає,
 * кнопка видима лише в локальній розробці й не потрапляє в опубліковану збірку.
 * Перед публікацією форми замінити на `true` (docs/homepage.md, розділ 4.2).
 */
const showCta = process.env.NODE_ENV === "development";
const contactIds: QuickContactId[] = ["email", "whatsapp"];

/**
 * Перший екран. До `md` — один вертикальний потік; від `md` — композиція попереднього сайту:
 * портрет і PORTFOLIO ліворуч, привітання й меню праворуч, два великі кола, мови внизу.
 * Розміри тексту беруться з токенів, полотно цілим не масштабується.
 */
export function FirstScreen({ locale, text }: { locale: Locale; text: Dictionary }) {
  const navItems = sections.map((id) => ({ id, href: `#${id}`, label: text.nav[id] }));
  const hasNav = navItems.length > 0;
  const contacts = showQuickContacts ? (
    <QuickContacts
      label={text.aria.contacts}
      items={contactIds.map((id) => ({ id, href: "#contact", ...text.contacts[id] }))}
    />
  ) : null;
  const cta = showCta ? (
    <IceGlassCta href="#contact">{text.cta}</IceGlassCta>
  ) : null;
  const languages = <LocaleSwitcher locale={locale} label={text.aria.language} />;

  return (
    <section
      id="top"
      aria-label={text.aria.section}
      className="relative isolate flex min-h-svh flex-col gap-8 overflow-hidden px-gutter-sm pt-4 pb-8 md:block md:h-svh md:min-h-screen-min md:p-0"
    >
      <div aria-hidden className="grain pointer-events-none absolute inset-0 -z-10" />

      {/* телефон: кнопка меню та мови вгорі; від md — стовпчик меню на тонкій лінії */}
      <div
        id="navigation"
        className={`relative z-20 flex items-start justify-between gap-4 md:absolute md:top-3/10 md:right-gutter-md md:bottom-1/6 md:block md:py-2 lg:right-gutter-lg${hasNav ? "" : " max-md:justify-end md:hidden"}`}
      >
        {hasNav && (
          <>
            <div
              aria-hidden
              className="absolute inset-y-0 left-4 hidden w-2 justify-center md:flex"
            >
              <div className="w-px bg-linear-to-b from-ink-muted via-line to-transparent" />
            </div>
            <Navigation items={navItems} label={text.aria.nav} menuLabel={text.nav.menu} />
          </>
        )}
        <div className="md:hidden">{languages}</div>
        {contacts && <div className="relative hidden pt-6 pl-6 md:block">{contacts}</div>}
      </div>

      <header className="relative z-10 flex flex-col items-end gap-2 text-right md:absolute md:top-gutter-md md:right-gutter-md md:left-5/12 lg:right-gutter-lg">
        <h1 className="font-display text-display">{text.greeting}</h1>
        <p className="font-sans text-body text-ink-muted lg:text-lead">{text.open}</p>
        {cta && <div className="mt-4 md:mt-6">{cta}</div>}
      </header>

      {/* портрет на світлішій площині та вертикальний напис */}
      <div className="relative -mx-gutter-sm aspect-portrait-mobile md:absolute md:inset-y-0 md:left-0 md:mx-0 md:aspect-auto md:w-5/12">
        <div
          aria-hidden
          className="absolute inset-0 hidden bg-linear-to-r from-transparent via-surface to-transparent md:block"
        />
        <Portrait />
        <div
          role="img"
          aria-label={text.aria.portfolio}
          className="writing-vertical absolute top-0 left-2 flex h-full w-fit rotate-180 items-center justify-between pt-6 pb-8 font-display text-hero md:left-4"
        >
          {Array.from(text.portfolio).map((letter, index) => (
            // перші чотири літери (PORT) приглушені, як двотонний напис попереднього сайту
            <span aria-hidden key={index} className={index < 4 ? "text-ink-muted/60" : "text-ink"}>
              {letter}
            </span>
          ))}
        </div>
      </div>

      {/* темне опукле коло зі спеціалізацією */}
      <div className="relative -mt-8 flex aspect-square w-4/5 flex-col justify-center rounded-full bg-linear-to-br from-surface via-canvas to-canvas px-6 shadow-slab md:absolute md:bottom-0 md:left-1/2 md:mt-0 md:size-orb-lg md:-translate-x-1/2 md:translate-y-1/2 md:justify-start md:px-0 lg:left-3/8">
        <div aria-hidden className="absolute inset-0 rounded-full bg-radial-[ellipse_at_30%_10%] from-ink/8 via-transparent to-transparent" />
        <p className="relative flex flex-col self-center font-display md:absolute md:bottom-1/2 md:mb-4 md:left-1/2 md:w-max md:-translate-x-1/2 md:self-auto">
          <span className="text-statement">
            <RichText text={text.role.title} accentClassName="font-bold" />
          </span>
          <span className="text-statement">
            <RichText text={text.role.sub} />
          </span>
        </p>
      </div>

      {/* філософія: на телефоні з короткою лінією, від md — у заглибленому колі */}
      <div className="flex flex-col gap-4 self-end md:absolute md:top-4/7 md:left-1/2 md:size-orb-sm md:-translate-x-1/2 md:-translate-y-1/2 md:items-center md:justify-center md:rounded-full md:bg-linear-to-br md:from-canvas md:via-surface md:to-surface md:shadow-slab lg:left-7/12">
        <div aria-hidden className="absolute inset-0 hidden rounded-full bg-radial-[ellipse_at_70%_90%] from-ink/8 via-transparent to-transparent md:block" />
        <div aria-hidden className="h-px w-section-sm bg-ink-muted md:hidden" />
        <p className="relative flex flex-col gap-3">
          <span className="font-display text-heading">
            <RichText text={text.tagline.lead} accentAs="span" />
          </span>
          <em className="font-display text-emphasis">{text.tagline.accent}</em>
        </p>
      </div>

      {contacts && <div className="md:hidden">{contacts}</div>}

      <div className="hidden md:absolute md:right-gutter-md md:bottom-gutter-md md:block lg:right-gutter-lg lg:bottom-gutter-lg">
        {languages}
      </div>
    </section>
  );
}
