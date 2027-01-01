"use client";

import { type ReactNode, useRef } from "react";

import { arrivalOpacity, gsap, MOTION, ScrollTrigger, useGSAP } from "@/animations/gsap";

/** Поява картки та крок між сусідніми, с. */
const DURATION = 0.8;
const STAGGER = 0.25;
/** Зсув знизу, px. */
const RISE = 20;
/** Якщо сітка вже на першому екрані, картки стартують трохи пізніше за заголовок, с. */
const AFTER_TITLE = 0.15;

/**
 * Список карток: коли сітка заходить в екран, картки виходять одна за одною, один раз.
 * Єдиний, хто їх рухає: `FirstScreenIntro` і `ScrollReveal` вміст `[data-cards]` не чіпають.
 * До старту картки ховає `globals.css`; стани наведення лишаються за `WorkCard`.
 * З `prefers-reduced-motion` картки так само по черзі проявляються, але без зсуву.
 */
export function CardList({ className, children }: { className: string; children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);

  useGSAP(() => {
    const ul = list.current;
    if (!ul) return;

    gsap.matchMedia().add(MOTION, (context) => {
      const reduce = context.conditions?.reduce;
      const cards = gsap.utils.toArray<HTMLElement>(ul.children);
      const startOpacity = arrivalOpacity();
      let trigger: ScrollTrigger | undefined;
      let tween: gsap.core.Tween | undefined;

      // кадр очікування: Next.js після переходу спершу виставляє позицію прокручування
      const frame = requestAnimationFrame(() => {
        const { top } = ul.getBoundingClientRect();
        // JavaScript запізнився, запобіжник уже показав картки на екрані: удруге не ховаємо
        if (top < window.innerHeight && cards.some((card) => getComputedStyle(card).opacity !== "0")) {
          ul.setAttribute("data-cards-shown", "");
          return;
        }

        cards.forEach((card) => (card.style.animation = "none"));
        const onFirstScreen = top + window.scrollY < window.innerHeight;
        // на першому екрані після переходу картки не зникають повністю (див. `arrivalOpacity`)
        gsap.set(cards, { opacity: onFirstScreen ? startOpacity : 0, ...(reduce ? {} : { y: RISE }) });
        ul.setAttribute("data-cards-shown", "");

        const play = () => {
          tween = gsap.to(cards, {
            opacity: 1,
            ...(reduce ? {} : { y: 0 }),
            duration: DURATION,
            delay: onFirstScreen ? AFTER_TITLE : 0,
            stagger: STAGGER,
            // плавний і старт, і зупинка; без пружин
            ease: "sine.inOut",
            clearProps: "opacity,transform",
          });
        };

        if (top < window.innerHeight * 0.9) play();
        else trigger = ScrollTrigger.create({ trigger: ul, start: "clamp(top 90%)", once: true, onEnter: play });
      });

      // сторінку сховано: наступний показ починається спочатку
      return () => {
        cancelAnimationFrame(frame);
        trigger?.kill();
        tween?.kill();
        gsap.set(cards, { clearProps: "opacity,transform" });
        cards.forEach((card) => (card.style.animation = ""));
        ul.removeAttribute("data-cards-shown");
      };
    });
  });

  return (
    <ul ref={list} data-cards className={className}>
      {children}
    </ul>
  );
}
