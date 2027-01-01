"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, ViewTransition } from "react";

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
 * Поки триває перехід, браузер не передає натискання елементам сторінки: вони дістаються `<html>`.
 * Натискання на шапку тоді завершує перехід і виконується, а не губиться.
 */
function passClickToHeader(event: MouseEvent) {
  if (event.target !== document.documentElement) return;
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const control = [...document.querySelectorAll<HTMLElement>(".site-header a, .site-header button")].find((element) => {
    const box = element.getBoundingClientRect();
    return event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
  });
  if (!control) return;

  // ще не в типах TypeScript; де властивості немає, натискання виконається і без завершення переходу
  (document as Document & { activeViewTransition?: { skipTransition(): void } | null }).activeViewTransition?.skipTransition();
  control.click();
}

/**
 * Запускає плавний перехід при зміні адреси. Сама мітка невидима: вона лише дає React привід
 * почати View Transition, а розчиняється весь видимий екран (`root` у `globals.css`).
 * Так стара сторінка не зміщується й не масштабується, навіть якщо була прокручена.
 */
/**
 * Запис історії після звичайного якірного посилання не має стану Next.js, і кнопка «Назад»
 * на такий запис лишала б на екрані іншу сторінку. Переносимо в нього стан поточної сторінки.
 */
function keepRouterStateOnAnchor(event: MouseEvent) {
  if (!(event.target instanceof Element) || !event.target.closest('a[href^="#"]')) return;

  const state = history.state;
  window.addEventListener(
    "popstate",
    () => {
      if (!history.state) History.prototype.replaceState.call(history, state, "");
    },
    { once: true },
  );
}

export function PageTransition() {
  useEffect(() => {
    document.addEventListener("click", passClickToHeader);
    document.addEventListener("click", keepRouterStateOnAnchor, true);
    return () => {
      document.removeEventListener("click", passClickToHeader);
      document.removeEventListener("click", keepRouterStateOnAnchor, true);
    };
  }, []);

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
