import type { Dictionary } from "@/i18n/getDictionary";

import { ContactForm } from "./ContactForm";
import { DirectContacts } from "./DirectContacts";

/**
 * Contact: заголовок, строк відповіді та форма. Ширину, поля й відступи між секціями
 * задає сторінка (`src/app/[lang]/page.tsx`).
 * До `lg` — один стовпчик (форма в колонці `max-w-text`), від `lg` — дві колонки.
 */
export function ContactSection({ text: dictionary }: { text: Dictionary }) {
  const text = dictionary.contact;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="flex flex-col gap-8 lg:grid lg:grid-cols-2 lg:gap-x-grid-xl"
    >
      <div className="flex max-w-text flex-col gap-4">
        <h2 id="contact-title" className="font-display text-display">
          {text.title}
        </h2>
        <p className="font-sans text-lead text-ink-muted">{text.responseTime}</p>
      </div>
      <div className="flex flex-col gap-8">
        <ContactForm text={text} />
        <DirectContacts text={dictionary} />
      </div>
    </section>
  );
}
