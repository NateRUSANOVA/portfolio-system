import Link from "next/link";

import type { Dictionary } from "@/i18n/getDictionary";
import type { Locale } from "@/i18n/locales";

import { ContactForm } from "./ContactForm";
import { DirectContacts } from "./DirectContacts";

/**
 * Contact: заголовок, строк відповіді та форма. Ширину, поля й відступи між секціями
 * задає сторінка (`src/app/(site)/[lang]/page.tsx`).
 * До `lg` — один стовпчик (форма в колонці `max-w-text`), від `lg` — дві колонки.
 */
export function ContactSection({ locale, text: dictionary }: { locale: Locale; text: Dictionary }) {
  const text = dictionary.contact;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="flex flex-col gap-8 lg:grid lg:grid-cols-2 lg:gap-x-grid-xl"
    >
      <div className="flex max-w-text flex-col gap-4">
        <h2 id="contact-title" className="font-display text-display text-ink text-velvet-md">
          {text.title}
        </h2>
        <p className="font-sans text-lead text-ink-muted">{text.responseTime}</p>
      </div>
      <div className="flex flex-col gap-8">
        <ContactForm text={text} />
        <DirectContacts text={dictionary} />
        <Link
          href={`/${locale}/contact`}
          className="inline-flex min-h-tap items-center self-start font-sans text-caption text-ink-muted underline underline-offset-4 transition duration-quiet ease-quiet hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
        >
          {text.allWays}
        </Link>
      </div>
    </section>
  );
}
