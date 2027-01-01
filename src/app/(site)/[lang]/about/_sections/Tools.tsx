import type { Dictionary } from "@/i18n/getDictionary";

/** Інструменти: назви з тонкою лінією зверху, без карток і логотипів. */
export function Tools({ text }: { text: Dictionary["aboutPage"]["tools"] }) {
  return (
    <section id="tools" aria-labelledby="tools-title" className="flex flex-col gap-8">
      <h2 id="tools-title" className="font-display text-display text-ink text-velvet-md">
        {text.title}
      </h2>
      <ul className="grid grid-cols-2 gap-6 md:grid-cols-3">
        {text.items.map((tool) => (
          <li key={tool} className="border-t border-line/50 pt-4 font-display text-heading text-ink text-velvet-sm">
            {tool}
          </li>
        ))}
      </ul>
    </section>
  );
}
