"use client";

import { useRef } from "react";

import { arrivalOpacity, CALM_FADE, gsap, MOTION, useGSAP } from "@/animations/gsap";

/** Тривалість появи одного елемента, с. */
const DURATION = 0.65;
/** Увесь вихід першого екрана вкладається в цей час, с. */
const TOTAL = 1.5;
/** Крок між стартами: 100–150 мс. */
const INTERVAL = { min: 0.1, max: 0.15 };
/** Зсув знизу, px. */
const RISE = 24;
/** Великі фігури (`data-intro-shift`): довша поява й помітніший шлях. */
const SHAPE = { duration: 0.7, rise: 36 };

const duration = (item: HTMLElement, reduce?: boolean) =>
  reduce ? CALM_FADE.duration : item.hasAttribute("data-intro-shift") ? SHAPE.duration : DURATION;

/**
 * Послідовна поява першого екрана. Ставиться всередині `<main>` сторінки; порядок задає
 * `data-intro="0"`, `"1"`… (однакові числа — разом), `data-intro-fade` — лише прозорість
 * (для фігур із власним зсувом чи поворотом), `data-intro-shift` — великі кола: прозорість і зсув
 * через `--intro-shift`, щоб не чіпати їхню позицію. До старту елементи ховає `globals.css`.
 * З `prefers-reduced-motion` порядок і час ті самі, але змінюється лише прозорість.
 * Next.js ховає відвідану сторінку, а не видаляє: тоді позначки знімаються, і після повернення
 * поява повторюється.
 */
export function FirstScreenIntro() {
  const anchor = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const root = anchor.current?.closest("main");
    if (!root) return;

    gsap.matchMedia().add(MOTION, (context) => {
      const reduce = context.conditions?.reduce;
      const items = gsap.utils.toArray<HTMLElement>("[data-intro]", root);
      const startOpacity = arrivalOpacity();
      // сторінку сховано: наступний показ починається спочатку
      const reset = () => {
        items.forEach((item) => {
          item.removeAttribute("data-intro-done");
          item.style.animation = "";
        });
      };
      // якщо JavaScript запізнився й запобіжник уже показав вміст, удруге його не ховаємо
      const hidden = items.filter((item) => {
        if (item.hasAttribute("data-intro-done")) return false;
        // нижче першого екрана — з’явиться під час прокручування (`ScrollReveal`)
        const below = item.getBoundingClientRect().top + window.scrollY >= window.innerHeight;
        if (!below && getComputedStyle(item).opacity === "0") return true;
        item.setAttribute("data-intro-done", "");
        return false;
      });
      if (!hidden.length) return reset;

      // після восьмого кроку елементи виходять разом, щоб укластися в TOTAL
      const longest = Math.max(...hidden.map((item) => duration(item, reduce)));
      const lastAllowed = Math.floor((TOTAL - longest) / INTERVAL.min);
      const step = (item: HTMLElement) => Math.min(Number(item.dataset.intro), lastAllowed);
      // крок такий, щоб кожен елемент устиг закінчити до TOTAL
      const fits = hidden.map((item) => (TOTAL - duration(item, reduce)) / Math.max(1, step(item)));
      const interval = gsap.utils.clamp(INTERVAL.min, INTERVAL.max, Math.min(...fits));

      hidden.forEach((item) => {
        item.style.animation = "none"; // вимикає запобіжник: далі керує GSAP
        const shape = item.hasAttribute("data-intro-shift");
        // з обмеженим рухом усі елементи лише проявляються
        const fade = reduce || item.hasAttribute("data-intro-fade");
        const from = fade ? {} : shape ? { "--intro-shift": `${SHAPE.rise}px` } : { y: RISE };
        const to = fade ? {} : shape ? { "--intro-shift": "0px" } : { y: 0 };
        gsap.fromTo(
          item,
          { opacity: startOpacity, ...from },
          {
            opacity: 1,
            ...to,
            duration: duration(item, reduce),
            delay: step(item) * interval,
            // кола сповільнюються м’якше, щоб рух було видно до кінця
            ease: reduce ? CALM_FADE.ease : shape ? "power2.out" : "power3.out",
            clearProps: fade ? "opacity" : shape ? "opacity,--intro-shift" : "opacity,transform",
            onComplete: () => item.setAttribute("data-intro-done", ""),
          },
        );
      });

      return reset;
    });
  });

  return <span ref={anchor} hidden />;
}
