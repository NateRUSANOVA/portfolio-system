"use client";

import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};
const isScrolled = () => window.scrollY > 0;
const onServer = () => false;

/** Фон закріпленої шапки: зʼявляється, щойно сторінку прокрутили, щоб текст під шапкою не змішувався з меню. */
export function HeaderBackdrop() {
  const scrolled = useSyncExternalStore(subscribe, isScrolled, onServer);

  return (
    <div
      aria-hidden
      className={`absolute inset-0 bg-canvas shadow-raised transition-opacity duration-quiet ease-quiet motion-reduce:transition-none ${scrolled ? "pointer-events-auto opacity-100" : "opacity-0"}`}
    />
  );
}
