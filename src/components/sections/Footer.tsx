import Link from "next/link";

import { LocaleSwitcher } from "@/app/(site)/[lang]/_shared/LocaleSwitcher";
import type { Dictionary } from "@/i18n/getDictionary";
import type { Locale } from "@/i18n/locales";

import { CurrentYear } from "./CurrentYear";

/**
 * Footer: ім’я з роком, посилання на «Про мене» та «Контакти», перемикач мов і «наверх». Ширину, поля й відступи задає
 * сторінка (`src/app/(site)/[lang]/page.tsx`).
 * До `lg` — стопкою (ім’я, посилання, мови, «наверх»); від `lg` — в один рядок: ім’я ліворуч, решта праворуч.
 */
export function Footer({ locale, text, nav }: { locale: Locale; text: Dictionary["footer"]; nav: Dictionary["nav"] }) {
  const pages = [
    { href: `/${locale}/about`, label: nav.about },
    { href: `/${locale}/contact`, label: nav.contact },
  ];

  return (
    <footer
      id="footer"
      className="flex flex-col gap-4 border-t border-line/50 pt-6 lg:flex-row lg:items-center lg:justify-between"
    >
      <p data-reveal className="font-sans text-caption text-ink-muted">
        © <CurrentYear /> {text.name}
      </p>
      <div className="flex flex-col gap-4 md:flex-row md:flex-wrap md:items-center md:gap-8">
        <ul data-reveal data-reveal-group className="flex flex-wrap gap-x-6">
          {pages.map((page) => (
            <li key={page.href}>
              <Link
                href={page.href}
                className="inline-flex min-h-tap min-w-tap items-center rounded-control font-sans text-caption text-ink-muted underline-offset-4 transition duration-quiet ease-quiet hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
              >
                {page.label}
              </Link>
            </li>
          ))}
        </ul>
        <div data-reveal data-reveal-group>
          <LocaleSwitcher locale={locale} label={text.language} />
        </div>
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
