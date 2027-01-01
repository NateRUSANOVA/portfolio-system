"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, ViewTransition } from "react";

/**
 * Коли поза мітками переходу нічого не змінюється, React ховає шар `root` (прозорість 0, нульовий
 * розмір), і замість сторінки видно порожній екран. Скасовуємо саме ці дві миттєві анімації.
 */
function keepPageVisible() {
  document.getAnimations().forEach((animation) => {
    const effect = animation.effect as KeyframeEffect | null;
    const layer = effect?.pseudoElement;
    if (layer !== "::view-transition" && layer !== "::view-transition-group(root)") return;
    if (effect?.getTiming().duration === 0) animation.cancel();
  });
}

/**
 * Запускає плавний перехід при зміні адреси. Сама мітка невидима: вона лише дає React привід
 * почати View Transition, а розчиняється весь видимий екран (`root` у `globals.css`).
 * Так стара сторінка не зміщується й не масштабується, навіть якщо була прокручена.
 */
export function PageTransition() {
  const pathname = usePathname();

  return (
    <ViewTransition key={pathname} onEnter={keepPageVisible}>
      <span aria-hidden className="pointer-events-none fixed top-0 left-0 size-px" />
    </ViewTransition>
  );
}

/** Зміна мови замінює весь документ: мітка всередині `<body>` цього не помічає, тому є ще зовнішня. */
export function DocumentTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition default="none" enter="auto" exit="auto" onEnter={keepPageVisible}>
      {children}
    </ViewTransition>
  );
}
