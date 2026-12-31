import type { Dictionary } from "@/i18n/getDictionary";

/** Біографія на багатошаровій матовій плиті. Від `lg` заголовок ліворуч, плита праворуч. */
export function Story({ text }: { text: Dictionary["aboutPage"]["story"] }) {
  const [lead, ...rest] = text.paragraphs;
  return (
    <section id="story" aria-labelledby="story-title" className="flex flex-col gap-8 lg:grid lg:grid-cols-3 lg:gap-x-grid-xl">
      <h2 id="story-title" className="font-display text-display text-ink text-velvet-md lg:pt-slab">
        {text.title}
      </h2>
      <div data-reveal className="relative mr-4 md:mr-6 lg:col-span-2">
        <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-6 rounded-slab rounded-tl-card bg-linear-to-br from-surface/30 to-canvas shadow-slab md:translate-x-6 md:translate-y-8" />
        <div aria-hidden className="absolute inset-0 translate-x-2 translate-y-3 rounded-slab rounded-bl-card bg-linear-to-br from-surface to-surface/30 shadow-slab md:translate-x-3 md:translate-y-4" />
        <div className="relative isolate overflow-hidden rounded-slab bg-surface p-slab shadow-slab">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 light-at-top-left from-ink-muted/15 to-transparent" />
          <div className="flex max-w-text flex-col gap-6">
            <p className="font-display text-heading">{lead}</p>
            {rest.map((paragraph) => (
              <p key={paragraph} className="font-sans text-body text-ink-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
