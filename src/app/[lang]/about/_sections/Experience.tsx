import type { Dictionary } from "@/i18n/getDictionary";

/** Що досвід дає дизайну: дві редакційні колонки різної ширини, без карток. */
export function Experience({ text }: { text: Dictionary["aboutPage"]["experience"] }) {
  return (
    <section id="experience" aria-labelledby="experience-title" className="flex flex-col gap-8">
      <h2 id="experience-title" className="font-display text-display text-ink text-velvet-md">
        {text.title}
      </h2>
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-grid-xl">
        <div className="flex max-w-text flex-col gap-4 border-t border-line/50 pt-6 lg:col-span-7">
          <h3 className="font-display text-heading text-ink text-velvet-sm">{text.mediation.title}</h3>
          <p className="font-sans text-body text-ink-muted">{text.mediation.text}</p>
        </div>
        <div className="flex max-w-text flex-col gap-4 border-t border-line/50 pt-6 lg:col-span-5 lg:mt-8">
          <h3 className="font-display text-heading text-ink text-velvet-sm">{text.industry.title}</h3>
          <p className="font-sans text-body text-ink-muted">{text.industry.text}</p>
        </div>
      </div>
    </section>
  );
}
