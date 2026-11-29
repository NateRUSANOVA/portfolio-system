import Link from "next/link";
import type { ComponentProps } from "react";

export type LanguageOption = {
  /** Код мови для атрибута `lang`: `fr`, `en`, `uk`. */
  code: string;
  /** Короткий видимий напис: FR, EN, UA. */
  label: string;
  /** Назва мови нею самою, для екранного диктора. */
  name: string;
  /** Адреса поточної сторінки цією мовою. */
  href: ComponentProps<typeof Link>["href"];
};

export type LanguageSwitcherProps = {
  options: LanguageOption[];
  /** `code` поточної мови. */
  activeCode: string;
  /** Назва перемикача для екранного диктора, уже перекладена. */
  label: string;
  /** Викликається, коли людина обирає мову: тут вибір можна запамʼятати. */
  onSelect?: (code: string) => void;
};

const link = [
  "flex min-h-tap min-w-tap items-center justify-center rounded-control px-2 font-sans text-switch",
  "transition duration-quiet ease-quiet motion-reduce:transition-none",
  "hover:bg-surface-hover hover:text-ink active:shadow-pressed",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
].join(" ");

// Поточну мову видно не лише за кольором: під нею є риска.
const linkState = {
  active: "text-ink",
  idle: "text-ink-muted",
};

const underline = {
  active: "border-accent",
  idle: "border-transparent",
};

/** Перемикач мов: посилання на ту саму сторінку іншою мовою. */
export function LanguageSwitcher({ options, activeCode, label, onSelect }: LanguageSwitcherProps) {
  return (
    <nav aria-label={label}>
      <ul className="flex gap-2">
        {options.map((option) => {
          const state = option.code === activeCode ? "active" : "idle";
          return (
            <li key={option.code}>
              <Link
                href={option.href}
                hrefLang={option.code}
                lang={option.code}
                aria-current={state === "active" ? "true" : undefined}
                onClick={() => onSelect?.(option.code)}
                className={`${link} ${linkState[state]}`}
              >
                <span className={`border-b-2 py-2 ${underline[state]}`}>{option.label}</span>
                <span className="sr-only"> — {option.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
