import { FirstScreenIntro } from "@/animations/FirstScreenIntro";
import { ScrollReveal } from "@/animations/ScrollReveal";
import type { Dictionary } from "@/i18n/getDictionary";

import { Relief } from "./Relief";

/** Повне ім’я, спеціалізація та відкритість до співпраці. */
export function Intro({ text }: { text: Dictionary["aboutPage"] }) {
  return (
    <section id="top" aria-labelledby="name" className="relative flex flex-col gap-8">
      <FirstScreenIntro />
      <ScrollReveal />
      <Relief introStep={3} className="absolute -top-8 right-0 -z-10 w-1/3" />
      <h1 data-intro="0" id="name" className="flex flex-col pt-section-sm font-display text-hero tracking-normal text-ink text-velvet-md md:text-velvet-lg md:pt-0">
        {/* пробіл між словами потрібен для читання вголос */}
        <span>{text.firstName} </span>
        <span className="pl-8 lg:pl-section-md">{text.lastName}</span>
      </h1>
      <div className="flex max-w-text flex-col gap-3">
        <p data-intro="1" className="font-display text-heading">{text.role}</p>
        <p data-intro="2" className="font-sans text-lead text-ink-muted">{text.open}</p>
      </div>
    </section>
  );
}
