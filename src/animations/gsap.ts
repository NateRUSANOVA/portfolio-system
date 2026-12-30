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
