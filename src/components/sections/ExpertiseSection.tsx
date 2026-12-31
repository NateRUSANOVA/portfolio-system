import type { Dictionary } from "@/i18n/getDictionary";

/**
 * Mes compétences: заголовок і три компетенції. Ширину, поля й відступи між секціями
 * задає сторінка (`src/app/(site)/[lang]/page.tsx`).
 * До `lg` — один стовпчик (від `md` у колонці `max-w-text`), від `lg` — три колонки.
 */
export function ExpertiseSection({ text }: { text: Dictionary["expertise"] }) {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="flex flex-col gap-8 lg:gap-grid-xl">
      <h2 id="expertise-title" className="font-display text-display text-ink text-velvet-md">
        {text.title}
      </h2>
      <ol className="grid max-w-text gap-8 lg:max-w-none lg:grid-cols-3 lg:gap-x-grid-xl lg:gap-y-4">
        {text.items.map((item, index) => (
          <li key={item.title} className="flex flex-col gap-4 border-t border-line/50 pt-6 lg:row-span-3 lg:grid lg:grid-rows-subgrid">
            {/* від lg рядки li спільні (subgrid): описи починаються на одній висоті.
                номер декоративний: порядок уже передає нумерований список */}
            <span data-reveal aria-hidden className="font-sans text-heading font-light text-ink-muted/60 lg:text-display">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-heading">{item.title}</h3>
            <p className="mt-2 font-sans text-body text-ink-muted">{item.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
