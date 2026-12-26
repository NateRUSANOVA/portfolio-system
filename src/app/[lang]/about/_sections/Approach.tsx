import type { Dictionary } from "@/i18n/getDictionary";

/** Філософія крупно, три принципи зміщеними рядками. */
export function Approach({ text }: { text: Dictionary["aboutPage"]["approach"] }) {
  const places = ["lg:col-start-1", "lg:col-start-4", "lg:col-start-7"];
  return (
    <section id="approach" aria-labelledby="approach-title" className="flex flex-col gap-8">
      <h2 id="approach-title" className="font-display text-display text-ink text-velvet-md">
        {text.title}
      </h2>
      <p className="max-w-text font-display text-display italic">{text.philosophy}</p>
      <ul className="grid gap-6 lg:grid-cols-12 lg:gap-x-grid-xl">
        {text.principles.map((principle, index) => (
          <li key={principle.title} className={`flex max-w-text flex-col gap-2 border-t border-line/50 pt-4 lg:col-span-6 ${places[index]}`}>
            <h3 className="font-display text-heading text-ink text-velvet-sm">{principle.title}</h3>
            <p className="font-sans text-body text-ink-muted">{principle.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
