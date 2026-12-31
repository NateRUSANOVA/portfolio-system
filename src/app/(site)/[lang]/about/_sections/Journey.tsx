import type { ReactNode } from "react";

import type { Dictionary } from "@/i18n/getDictionary";

/**
 * Професійний шлях — одна скульптурна композиція з чотирьох шарів, що перекривають один одного.
 * Психологія — широка й масивна основа, цифровий дизайн — найсвітліша кругла кульмінація.
 * Порядок у розмітці збігається з порядком читання. Шари перекриваються на 32 px, а внизу
 * кожного є більший запас, тому текст ніколи не ховається під наступним шаром.
 */
export function Journey({ text }: { text: Dictionary["aboutPage"]["journey"] }) {
  const { psychology, events, mediation, design } = text;
  return (
    <section id="journey" aria-labelledby="journey-title" className="flex flex-col gap-8">
      <h2 id="journey-title" className="font-display text-display text-ink text-velvet-md">
        {text.title}
      </h2>
      <ol className="flex flex-col lg:grid lg:grid-cols-12">
        {/* 1. основа */}
        <Layer className="mr-4 lg:col-span-9 lg:col-start-1 lg:mr-0" surface="rounded-slab rounded-tr-card" light="light-at-top-left from-ink-muted/25">
          <div className="flex flex-col gap-4 p-slab pb-section-sm">
            <h3 className="font-display text-display text-ink text-velvet-md">{psychology.title}</h3>
            <p className="font-sans text-lead">{psychology.meta}</p>
            <p className="max-w-text font-display text-heading">{psychology.text}</p>
          </div>
        </Layer>

        {/* 2. вужчий шар, зсунутий праворуч */}
        <Layer className="-mt-8 ml-8 lg:col-span-6 lg:col-start-7 lg:ml-0" surface="rounded-slab rounded-bl-card" light="light-at-15-0 from-ink-muted/10">
          <div className="flex flex-col gap-3 p-slab pb-section-sm">
            <h3 className="font-display text-heading text-ink text-velvet-sm">{events.title}</h3>
            <p className="font-sans text-body">{events.meta}</p>
          </div>
        </Layer>

        {/* 3. глибший, темніший шар ліворуч */}
        <Layer className="-mt-8 mr-8 lg:col-span-6 lg:col-start-2 lg:mr-0" surface="rounded-slab rounded-br-card" tone="bg-canvas" light="light-at-70-90 from-surface">
          <div className="flex flex-col gap-3 p-slab pb-section-sm">
            <h3 className="font-display text-heading text-ink text-velvet-sm">{mediation.title}</h3>
            <p className="font-sans text-body">{mediation.meta}</p>
          </div>
        </Layer>

        {/* 4. кульмінація: матова поверхня Champagne Pearl; текст лише на світлій частині градієнта */}
        <Layer
          className="-mt-8 md:ml-auto md:aspect-square md:w-4/5 lg:col-span-8 lg:col-start-5 lg:w-full xl:col-span-7 xl:col-start-6"
          surface="rounded-slab surface-pearl md:rounded-full"
          tone=""
          light=""
        >
          <div aria-hidden className="grain pointer-events-none absolute inset-0 -z-10" />
          <div className="flex h-full flex-col items-center justify-center gap-6 p-slab pt-section-sm pb-section-md text-center text-canvas md:px-section-sm md:pt-slab lg:px-section-md">
            <h3 className="font-display text-hero tracking-normal text-velvet-pearl-md md:text-velvet-pearl-lg">{design.title}</h3>
            <p className="max-w-text font-sans text-lead">{design.text}</p>
          </div>
        </Layer>
      </ol>
    </section>
  );
}

function Layer({
  children,
  className,
  surface,
  light,
  tone = "bg-surface",
}: {
  children: ReactNode;
  /** місце шару в композиції */
  className: string;
  /** обрис шару */
  surface: string;
  /** напрямок і колір світла */
  light: string;
  tone?: string;
}) {
  return (
    <li data-reveal className={`relative ${className}`}>
      <div className={`relative isolate h-full overflow-hidden shadow-slab ${tone} ${surface}`}>
        <div aria-hidden className={`pointer-events-none absolute inset-0 -z-10 to-transparent ${light}`} />
        {children}
      </div>
    </li>
  );
}
