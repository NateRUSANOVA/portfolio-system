"use client";

import { useRef } from "react";

import { CALM_FADE, gsap, MOTION, ScrollTrigger, useGSAP } from "@/animations/gsap";

/** Поява одного елемента, с; крок між сусідніми; увесь крок однієї групи не довший за SPREAD. */
const DURATION = 0.65;
const STAGGER = 0.12;
const SPREAD = 0.9;
/** Зсув знизу, px. */
const RISE = 32;
/** Футер виходить м’якше: довше, з меншим зсувом, групами. */
const FOOTER = { duration: 0.75, stagger: 0.15, rise: 14 };

/** Що рухається саме по собі: заголовки, тексти, рядки, картинки, поля, посилання й кнопки. */
const CONTENT = "h1,h2,h3,h4,p,li,figure,img,blockquote,label,input,textarea,button,a";
/** Позначені вручну: поверхні, рядки й декор, що рухаються разом із власним вмістом. */
const MARKED = "[data-reveal],[data-intro]";
/** Усередині цих елементів нічого окремо не рухаємо (група у футері — одне ціле). */
const WHOLE = "p,h1,h2,h3,h4,a,button,figure,[data-reveal-group]";

function collect(roots: Element[]) {
  const all = roots.flatMap((root) => [...root.querySelectorAll<HTMLElement>(`${CONTENT},${MARKED}`)]);
  const usable = all.filter((el) => {
    // картки веде `CardList`
    if (el.closest("[data-cards]")) return false;
    if (el.parentElement?.closest(WHOLE)) return false;
    if (el.matches(MARKED)) return true;
    return !el.closest("[aria-hidden]:not([aria-hidden=false]), .sr-only");
  });
  // контейнер без позначки поступається своїм елементам
  return usable.filter((el) => el.matches(MARKED) || !usable.some((other) => other !== el && el.contains(other)));
}

/**
 * Поелементна поява під час прокручування: все, що нижче видимої частини сторінки, і футер.
 * Видиме одразу не чіпаємо (перший екран веде `FirstScreenIntro`), тож блимання немає,
 * а без JavaScript усе лишається на місці. З `prefers-reduced-motion` — лише прозорість, без зсувів.
 */
export function ScrollReveal() {
  const anchor = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const main = anchor.current?.closest("main");
    if (!main) return;

    gsap.matchMedia().add(MOTION, (context) => {
      const reduce = context.conditions?.reduce;
      let items: HTMLElement[] = [];
      let triggers: ScrollTrigger[] = [];

      const clear = (targets: HTMLElement[]) => {
        if (targets.length) gsap.set(targets, { clearProps: "opacity,transform,transition" });
      };

      // кадр очікування: Next.js після переходу спершу виставляє позицію прокручування
      const frame = requestAnimationFrame(() => {
        const footer = document.getElementById("footer");
        items = collect(footer ? [main, footer] : [main]).filter(
          (el) => el.getClientRects().length > 0 && el.getBoundingClientRect().top >= window.innerHeight,
        );
        if (!items.length) return;

        const opacity = new Map<Element, number>();
        items.forEach((el) => {
          const style = getComputedStyle(el);
          opacity.set(el, Number(style.opacity));
          // власний зсув чи поворот не чіпаємо: такі елементи лише проявляються
          const placed = [style.transform, style.translate, style.rotate].some((value) => value !== "none");
          const rise = footer?.contains(el) ? FOOTER.rise : RISE;
          gsap.set(el, { transition: "none", opacity: 0, ...(placed || reduce ? {} : { y: rise }) });
        });

        const batch = (
          targets: HTMLElement[],
          start: string,
          { duration, stagger }: { duration: number; stagger: number },
        ) =>
          ScrollTrigger.batch(targets, {
            start,
            once: true,
            interval: 0.1,
            onEnter: (elements) => {
              const entered = elements as HTMLElement[];
              // перестрибнуті (перехід за якорем) показуємо одразу, щоб видимі не чекали в черзі
              const passed = entered.filter((el) => el.getBoundingClientRect().bottom < 0);
              const visible = entered.filter((el) => !passed.includes(el));
              clear(passed);
              if (!visible.length) return;
              gsap.to(visible, {
                opacity: (_, el: Element) => opacity.get(el) ?? 1,
                ...(reduce ? {} : { y: 0 }),
                duration: reduce ? CALM_FADE.duration : duration,
                ease: reduce ? CALM_FADE.ease : "power2.out",
                stagger: { amount: Math.min(stagger * (visible.length - 1), SPREAD) },
                overwrite: true,
                onComplete: () => clear(visible),
              });
            },
          });

        // футер стоїть у самому низу: 90% висоти екрана він не досягає, тому для нього нижчий поріг
        const inFooter = (el: HTMLElement) => Boolean(footer?.contains(el));
        triggers = [
          ...batch(items.filter((el) => !inFooter(el)), "top 90%", { duration: DURATION, stagger: STAGGER }),
          ...batch(items.filter(inFooter), "top bottom-=24", FOOTER),
        ];
      });

      return () => {
        cancelAnimationFrame(frame);
        triggers.forEach((trigger) => trigger.kill());
        gsap.killTweensOf(items);
        clear(items);
      };
    });
  });

  return <span ref={anchor} hidden />;
}
