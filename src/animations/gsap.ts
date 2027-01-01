"use client";

/**
 * Єдина точка входу для GSAP: анімації імпортують усе звідси, а не з пакетів.
 * Правила — CLAUDE.md, розділ «Анімації».
 */
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };

/** Прозорість, з якої стартує перший екран після переходу всередині сайту. */
const AFTER_NAVIGATION = 0.4;
let entryPath: string | undefined;
let navigated = false;

/**
 * Початкова прозорість першого екрана. При відкритті сайту — 0. Після переходу між сторінками — вище:
 * інакше стара сторінка розчиняється в порожню нову й екран «блимає».
 */
export function arrivalOpacity() {
  entryPath ??= window.location.pathname;
  navigated ||= window.location.pathname !== entryPath;
  return navigated ? AFTER_NAVIGATION : 0;
}
