import Link from "next/link";

import type { Dictionary } from "@/i18n/getDictionary";
import type { Locale } from "@/i18n/locales";

/**
 * À propos de moi: заголовок, короткий текст і посилання на сторінку «Про мене». Ширину, поля й відступи між секціями
 * задає сторінка (`src/app/(site)/[lang]/page.tsx`).
 * Tactile / Sculptural: заголовок — Velvet Typography, текст — на матовій графітовій плиті з трьох
 * об'ємних шарів. До `lg` — одна колонка; від `lg` — та сама триколонкова сітка, що й у
 * «Mes compétences»: заголовок у першій колонці, поверхня в двох інших.
 */
export function AboutSection({ locale, text }: { locale: Locale; text: Dictionary["about"] }) {
  const [lead, ...rest] = text.paragraphs;
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="flex flex-col gap-8 lg:grid lg:grid-cols-3 lg:gap-x-grid-xl"
    >
      <h2
        id="about-title"
        className="font-display text-display text-ink text-velvet-md lg:pt-slab"
      >
        {text.title}
      </h2>
      <div data-reveal className="relative lg:col-span-2">
        {/* три об'ємні шари однієї форми: кожен глибший шар зсунутий вниз і вправо
            та має інший тон і закруглення, тож вони читаються як єдина архітектурна споруда */}
        <div
          aria-hidden
          className="absolute inset-0 translate-x-4 translate-y-6 rounded-slab rounded-tl-card bg-linear-to-br from-surface/30 to-canvas shadow-slab md:translate-x-6 md:translate-y-8"
        />
        <div
          aria-hidden
          className="absolute inset-0 translate-x-2 translate-y-3 rounded-slab rounded-bl-card bg-linear-to-br from-surface/70 to-surface/20 shadow-slab md:translate-x-3 md:translate-y-4"
        />
        <div className="relative isolate overflow-hidden rounded-slab bg-linear-to-br from-surface via-surface to-canvas p-slab shadow-slab">
          {/* матова оксамитова фактура: зерно та м’яке світло зверху-ліворуч */}
          <div aria-hidden className="grain pointer-events-none absolute inset-0 -z-10" />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 light-at-top-left from-ink/5 to-transparent"
          />
          <div className="flex max-w-text flex-col gap-6">
            {/* перший абзац — виразніший вступ, решта — спокійний текст */}
            <p className="font-display text-heading">{lead}</p>
            {rest.map((paragraph) => (
              <p key={paragraph} className="font-sans text-body text-ink-muted">
                {paragraph}
              </p>
            ))}
            <Link
              href={`/${locale}/about`}
              className="inline-flex min-h-tap items-center self-start font-sans text-body underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {text.more}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
