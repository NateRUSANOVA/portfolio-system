import { FirstScreenIntro } from "@/animations/FirstScreenIntro";
import { ScrollReveal } from "@/animations/ScrollReveal";
import type { Dictionary } from "@/i18n/getDictionary";

import { hasContacts, SiteContacts } from "../_shared/SiteContacts";
import { Portrait } from "./Portrait";
import { IceGlassCta } from "./IceGlassCta";
import { RichText } from "./RichText";

/**
 * Перший екран. До `md` — один вертикальний потік; від `md` — композиція попереднього сайту:
 * портрет і PORTFOLIO ліворуч, привітання праворуч, два великі кола. Меню, мови та швидкі контакти
 * лежать у спільній шапці поверх цього екрана (`_shared/SiteHeader.tsx`); швидкі контакти
 * там лише від `lg`, а до того — внизу цього екрана.
 * Розміри тексту беруться з токенів, полотно цілим не масштабується.
 */
export function FirstScreen({ text }: { text: Dictionary }) {
  return (
    <section
      id="top"
      aria-label={text.aria.section}
      className="relative isolate flex min-h-svh flex-col gap-8 overflow-hidden px-gutter-sm pt-4 pb-8 md:block md:h-svh md:min-h-screen-min md:p-0"
    >
      <FirstScreenIntro />
      <ScrollReveal />
      <div aria-hidden className="grain pointer-events-none absolute inset-0 -z-10" />

      {/* до md: місце під рядок спільної шапки (кнопка меню та мови), щоб привітання не зсунулося */}
      <div aria-hidden className="mb-0.5 min-h-tap md:hidden" />

      <header className="relative z-10 flex flex-col items-end gap-2 text-right md:absolute md:top-section-md md:right-gutter-md md:left-5/12 lg:top-section-lg lg:right-gutter-lg">
        <h1 data-intro="0" className="font-display text-display">{text.greeting}</h1>
        <p data-intro="1" className="font-sans text-body text-ink-muted lg:text-lead">{text.open}</p>
        <div data-intro="2" className="mt-4 md:mt-6">
          <IceGlassCta href="#contact">{text.cta}</IceGlassCta>
        </div>
      </header>

      {/* портрет на світлішій площині та вертикальний напис */}
      <div data-intro="3" data-intro-fade className="relative -mx-gutter-sm aspect-portrait-mobile md:absolute md:inset-y-0 md:left-0 md:mx-0 md:aspect-auto md:w-5/12">
        <div
          aria-hidden
          className="absolute inset-0 hidden bg-linear-to-r from-transparent via-surface to-transparent md:block"
        />
        <Portrait />
        <div
          role="img"
          aria-label={text.aria.portfolio}
          className="writing-vertical absolute top-0 left-2 flex h-full w-fit rotate-180 items-center justify-between pt-6 pb-8 font-display text-hero md:left-4 md:pb-section-md md:tracking-normal"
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
      <div data-intro="4" data-intro-shift className="relative -mt-8 flex aspect-square w-4/5 flex-col justify-center rounded-full bg-linear-to-br from-surface via-canvas to-canvas px-6 shadow-slab md:absolute md:bottom-0 md:left-1/2 md:mt-0 md:size-orb-lg md:-translate-x-1/2 md:translate-y-1/2 md:justify-start md:px-0 lg:left-3/8">
        <div aria-hidden className="absolute inset-0 rounded-full light-at-30-10 from-ink/8 via-transparent to-transparent" />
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
      <div data-intro="5" data-intro-shift className="flex flex-col gap-4 self-end md:absolute md:top-4/7 md:left-1/2 md:size-orb-sm md:-translate-x-1/2 md:-translate-y-1/2 md:items-center md:justify-center md:rounded-full md:bg-linear-to-br md:from-canvas md:via-surface md:to-surface md:shadow-slab lg:left-7/12">
        <div aria-hidden className="absolute inset-0 hidden rounded-full light-at-70-90 from-ink/8 via-transparent to-transparent md:block" />
        <div aria-hidden className="h-px w-section-sm bg-ink-muted md:hidden" />
        <p className="relative flex flex-col gap-3">
          <span className="font-display text-heading">
            <RichText text={text.tagline.lead} accentAs="span" />
          </span>
          <em className="font-display text-emphasis">{text.tagline.accent}</em>
        </p>
      </div>

      {hasContacts && (
        <div data-intro="6" className="md:absolute md:right-gutter-md md:bottom-gutter-md lg:hidden">
          <SiteContacts text={text} />
        </div>
      )}
    </section>
  );
}
