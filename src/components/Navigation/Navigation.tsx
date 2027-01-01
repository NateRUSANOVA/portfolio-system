"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ComponentProps, type FocusEvent } from "react";

import { Button } from "@/components/Button/Button";

export type NavigationItem = {
  /** Стабільний ідентифікатор пункту, за ним позначається активний. */
  id: string;
  /** Куди веде пункт. `#id` — секція поточної сторінки: звичайне якірне посилання без маршрутизатора. */
  href: ComponentProps<typeof Link>["href"];
  /** Назва пункту, уже перекладена. */
  label: string;
};

export type NavigationProps = {
  items: NavigationItem[];
  /** `id` пункту поточної сторінки. */
  activeId?: string;
  /** Назва навігації для екранного диктора, уже перекладена. */
  label: string;
  /** Напис на кнопці меню на вузькому екрані, уже перекладений. */
  menuLabel: string;
  /** З якого боку вирівняні кнопка та відкрите меню. */
  align?: "start" | "end";
};

const motion = "transition duration-quiet ease-quiet motion-reduce:transition-none";

const link = [
  "group flex min-h-tap min-w-tap items-center gap-3 rounded-control px-4 py-2 font-sans text-menu",
  "xl:gap-2 xl:px-2 xl:whitespace-nowrap",
  motion,
  "hover:bg-surface-hover hover:text-ink active:shadow-pressed",
  "outline-accent focus-visible:outline-2 focus-visible:outline-offset-2",
].join(" ");

// Активний пункт видно не лише за кольором тексту: перед ним світиться заповнене коло.
const linkState = {
  active: "text-ink forced-colors:underline",
  idle: "text-ink-muted",
};

const marker = ["size-2 shrink-0 rounded-full border", motion].join(" ");

const markerState = {
  active: "border-accent bg-accent shadow-glow",
  idle: "border-transparent group-hover:border-accent group-focus-visible:border-accent",
};

// До `xl` список лежить поверх контенту; від `xl` це горизонтальний ряд без панелі.
const panel = [
  "max-xl:absolute max-xl:top-full max-xl:z-10 max-xl:mt-2 max-xl:w-max",
  "max-xl:rounded-card max-xl:border max-xl:border-ink-muted max-xl:p-3",
  "max-xl:bg-glass max-xl:shadow-raised max-xl:backdrop-blur-glass",
].join(" ");

const alignment = {
  start: { root: "items-start", panel: "max-xl:left-0" },
  end: { root: "items-end", panel: "max-xl:right-0" },
};

/**
 * Меню сайту: горизонтальний ряд від `xl`, а на вужчому екрані — кнопка, що відкриває меню поверх контенту.
 * Позицію на сторінці задає батьківський елемент.
 */
export function Navigation({ items, activeId, label, menuLabel, align = "start" }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;

    // Слухаємо весь документ: деякі браузери не ставлять фокус на кнопку після кліку.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };

    // Перехід «назад» чи «вперед» у браузері теж закриває меню.
    const onPopState = () => setOpen(false);

    window.addEventListener("popstate", onPopState);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("popstate", onPopState);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  // Фокус пішов далі меню: закриваємо, щоб воно не затуляло елемент у фокусі.
  const closeWhenFocusLeaves = (event: FocusEvent<HTMLElement>) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  };

  const closeAfterChoice = () => {
    if (!open) return;
    setOpen(false);
    toggleRef.current?.focus({ preventScroll: true });
  };

  return (
    <nav
      ref={rootRef}
      aria-label={label}
      onBlur={closeWhenFocusLeaves}
      className={`relative flex flex-col ${alignment[align].root}`}
    >
      <div className="xl:hidden">
        <Button
          ref={toggleRef}
          variant="secondary"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="flex items-center gap-3">
            <span
              aria-hidden
              className={`${marker} ${open ? markerState.active : "border-ink-muted"}`}
            />
            {menuLabel}
          </span>
        </Button>
      </div>

      <ul
        id={listId}
        className={`flex flex-col gap-2 xl:flex-row xl:gap-0 ${panel} ${alignment[align].panel} ${open ? "" : "max-xl:hidden"}`}
      >
        {items.map((item) => {
          const state = item.id === activeId ? "active" : "idle";
          // якір поточної сторінки прокручує сам браузер, без переходу й анімації
          const Anchor = typeof item.href === "string" && item.href.startsWith("#") ? "a" : Link;
          return (
            <li key={item.id}>
              <Anchor
                href={item.href as string}
                aria-current={state === "active" ? "page" : undefined}
                onClick={closeAfterChoice}
                className={`${link} ${linkState[state]}`}
              >
                <span aria-hidden className={`${marker} ${markerState[state]}`} />
                {item.label}
              </Anchor>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
