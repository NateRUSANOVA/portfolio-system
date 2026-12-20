import { LocaleSwitcher } from "@/app/[lang]/_shared/LocaleSwitcher";
import type { Dictionary } from "@/i18n/getDictionary";
import type { Locale } from "@/i18n/locales";

import { CurrentYear } from "./CurrentYear";

/**
 * Footer: ім’я з роком, перемикач мов і посилання «наверх». Ширину, поля й відступи задає
 * сторінка (`src/app/[lang]/page.tsx`).
 * До `md` — стопкою (ім’я, мови, «наверх»); від `md` — в один рядок: ім’я ліворуч, решта праворуч.
 */
export function Footer({ locale, text }: { locale: Locale; text: Dictionary["footer"] }) {
  return (
    <footer
      id="footer"
      className="flex flex-col gap-4 border-t border-line/50 pt-6 md:flex-row md:items-center md:justify-between"
    >
      <p className="font-sans text-caption text-ink-muted">
        © <CurrentYear /> {text.name}
      </p>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
        <LocaleSwitcher locale={locale} label={text.language} />
        <a
          href="#top"
          className="flex min-h-tap items-center gap-2 rounded-control font-sans text-switch text-ink-muted transition duration-quiet ease-quiet hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
        >
          <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-4">
            <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
          </svg>
          {text.top}
        </a>
      </div>
    </footer>
  );
}
