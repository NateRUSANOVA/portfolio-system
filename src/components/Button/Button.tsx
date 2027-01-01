"use client";

import Link from "next/link";
import { useId, type ComponentProps, type KeyboardEvent, type MouseEvent } from "react";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "default" | "large";

/** Якщо кнопку можна вимкнути, пояснення обовʼязкове. */
type DisabledProps =
  | { disabled?: undefined; disabledReason?: undefined }
  | { disabled: boolean; disabledReason: string };

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export type ButtonActionProps = Omit<
  ComponentProps<"button">,
  "disabled" | "aria-disabled" | "className" | "style"
> &
  CommonProps &
  DisabledProps & { href?: undefined };

/** Із `href` компонент стає посиланням: той самий вигляд, але це `a`, а не `button`. Вимкнути його не можна. */
export type ButtonLinkProps = Omit<ComponentProps<"a">, "className" | "style" | "href"> &
  CommonProps & { href: string; disabled?: undefined; disabledReason?: undefined };

export type ButtonProps = ButtonActionProps | ButtonLinkProps;

const base = [
  "inline-flex min-h-tap min-w-tap items-center justify-center rounded-control border",
  "text-center font-sans text-button",
  "transition duration-quiet ease-quiet motion-reduce:transition-none",
  // колір контуру заданий заздалегідь: з `transition` він з’являється одразу, а не за 200 мс
  "outline-accent focus-visible:outline-2 focus-visible:outline-offset-2",
].join(" ");

const sizes: Record<ButtonSize, string> = {
  default: "px-6 py-3",
  large: "px-8 py-4",
};

const enabledVariants: Record<ButtonVariant, string> = {
  primary: [
    "cursor-pointer border-accent bg-accent text-canvas shadow-raised",
    "hover:border-accent-hover hover:bg-accent-hover hover:shadow-glow motion-safe:hover:-translate-y-px",
    "active:border-accent-pressed active:bg-accent-pressed active:shadow-pressed motion-safe:active:translate-y-px",
  ].join(" "),
  secondary: [
    "cursor-pointer border-ink-muted bg-transparent text-ink",
    "hover:border-accent hover:bg-surface-hover hover:shadow-glow motion-safe:hover:-translate-y-px",
    "active:border-accent active:bg-canvas active:shadow-pressed motion-safe:active:translate-y-px",
  ].join(" "),
};

// Вимкнений стан: пунктирна межа (не лише колір), без світла та заглиблення.
const disabledVariants: Record<ButtonVariant, string> = {
  primary: "cursor-not-allowed border-dashed border-ink-muted bg-surface text-ink-muted",
  secondary: "cursor-not-allowed border-dashed border-ink-muted bg-transparent text-ink-muted",
};

const isActivationKey = (key: string) => key === "Enter" || key === " ";

function blockEvent(event: MouseEvent | KeyboardEvent) {
  event.preventDefault();
  event.stopPropagation();
}

/**
 * Кнопка дизайн-системи (з `href` — посилання з тим самим виглядом). Вимкнена кнопка лишається у фокусі (`aria-disabled`),
 * пояснює причину під собою та не виконує жодної дії.
 */
export function Button(allProps: ButtonProps) {
  const reasonId = useId();

  if (allProps.href !== undefined) {
    const { variant = "primary", size = "default", disabled, disabledReason, children, ...link } =
      allProps;
    void disabled;
    void disabledReason;
    // адреси сайту відкриваються без перезавантаження (тоді працює перехід між сторінками)
    const Anchor = link.href.startsWith("/") ? Link : "a";
    return (
      <Anchor {...link} className={`${base} ${sizes[size]} ${enabledVariants[variant]}`}>
        {children}
      </Anchor>
    );
  }

  const {
    variant = "primary",
    size = "default",
    disabled = false,
    disabledReason,
    type = "button",
    "aria-describedby": describedBy,
    children,
    href,
    ...props
  } = allProps;
  void href;

  // Замінюють обробники, передані ззовні, поки кнопка вимкнена.
  const blockedHandlers: Partial<ComponentProps<"button">> = {
    onClick: blockEvent,
    onClickCapture: undefined,
    onDoubleClick: blockEvent,
    onAuxClick: blockEvent,
    onMouseDown: undefined,
    onMouseUp: undefined,
    onPointerDown: undefined,
    onPointerUp: undefined,
    onTouchStart: undefined,
    onTouchEnd: undefined,
    onKeyDownCapture: undefined,
    onKeyUpCapture: undefined,
    onKeyDown: (event) => {
      if (isActivationKey(event.key)) blockEvent(event);
      else props.onKeyDown?.(event);
    },
    onKeyUp: (event) => {
      if (isActivationKey(event.key)) blockEvent(event);
      else props.onKeyUp?.(event);
    },
  };

  const showReason = disabled && Boolean(disabledReason);

  return (
    <span className="inline-flex flex-col items-start gap-2">
      <button
        {...props}
        {...(disabled ? blockedHandlers : undefined)}
        type={type}
        aria-disabled={disabled || undefined}
        aria-describedby={
          [describedBy, showReason ? reasonId : undefined].filter(Boolean).join(" ") || undefined
        }
        className={`${base} ${sizes[size]} ${(disabled ? disabledVariants : enabledVariants)[variant]}`}
      >
        {children}
      </button>
      {showReason && (
        <span id={reasonId} className="font-sans text-caption text-ink-muted">
          {disabledReason}
        </span>
      )}
    </span>
  );
}
