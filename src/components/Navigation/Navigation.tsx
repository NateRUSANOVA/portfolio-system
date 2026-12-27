"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ComponentProps, type FocusEvent } from "react";

import { Button } from "@/components/Button/Button";

export type NavigationItem = {
  /** Стабільний ідентифікатор пункту, за ним позначається активний. */
  id: string;
  /** Куди веде пункт. */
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
  "lg:gap-2 lg:px-2 lg:whitespace-nowrap xl:gap-3 xl:px-4",
  motion,
  "hover:bg-surface-hover hover:text-ink active:shadow-pressed",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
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

// До `lg` список лежить поверх контенту; від `lg` це горизонтальний ряд без панелі.
const panel = [
  "max-lg:absolute max-lg:top-full max-lg:z-10 max-lg:mt-2 max-lg:w-max",
  "max-lg:rounded-card max-lg:border max-lg:border-ink-muted max-lg:p-3",
  "max-lg:bg-glass max-lg:shadow-raised max-lg:backdrop-blur-glass",
].join(" ");

const alignment = {
  start: { root: "items-start", panel: "max-lg:left-0" },
  end: { root: "items-end", panel: "max-lg:right-0" },
};

/**
 * Меню сайту: горизонтальний ряд від `lg`, а на вужчому екрані — кнопка, що відкриває меню поверх контенту.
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
      <div className="lg:hidden">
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
        className={`flex flex-col gap-2 lg:flex-row lg:gap-0 xl:gap-2 ${panel} ${alignment[align].panel} ${open ? "" : "max-lg:hidden"}`}
      >
        {items.map((item) => {
          const state = item.id === activeId ? "active" : "idle";
          return (
            <li key={item.id}>
              <Link
                href={item.href}
                aria-current={state === "active" ? "page" : undefined}
                onClick={closeAfterChoice}
                className={`${link} ${linkState[state]}`}
              >
                <span aria-hidden className={`${marker} ${markerState[state]}`} />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
