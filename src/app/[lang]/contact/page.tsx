import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ContactForm } from "@/components/sections/ContactForm";
import { VelvetFilters } from "@/foundations/VelvetFilters";
import { getDictionary } from "@/i18n/getDictionary";
import { isLocale } from "@/i18n/locales";

import { Direct } from "./_sections/Direct";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const text = getDictionary(lang);
  return { title: text.contactPage.metaTitle, description: text.meta.description };
}

/** «Контакти» (docs/contact.md). Шапку й футер дає спільний layout. */
export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const text = getDictionary(lang);

  return (
    <main className="relative isolate overflow-x-clip md:min-h-screen-min">
      <div aria-hidden className="grain pointer-events-none absolute inset-0 -z-10" />
      <VelvetFilters />

      {/* угорі до `md` і праворуч від `md` лишається місце для шапки; не нижчий за її шар, щоб той не заходив на футер */}
      <div className="px-gutter-sm pt-section-sm pb-section-sm md:grid md:min-h-svh md:grid-cols-3 md:content-start md:px-gutter-md md:pt-0 md:pb-section-md lg:grid-cols-4 lg:px-gutter-lg lg:pb-section-lg">
        {/* від `lg`: вступ по центру, під ним контакти й форма; третя зона праворуч — меню шапки */}
        <div className="relative isolate flex w-full max-w-content flex-col gap-section-sm pt-8 md:col-span-2 md:pt-section-sm lg:col-span-3 lg:grid lg:grid-cols-2 lg:content-start lg:items-start lg:gap-x-section-sm lg:gap-y-8 lg:pt-4 lg:pr-6 xl:gap-x-section-lg xl:gap-y-grid-xl xl:pt-8 xl:pr-section-sm">
          <div aria-hidden className="pearl-light pointer-events-none absolute -top-section-md -left-section-md -z-10 size-orb-lg lg:left-1/2 lg:-translate-x-1/2" />

          <section id="top" aria-labelledby="contact-page-title" className="flex max-w-text flex-col gap-2 lg:col-span-2 lg:items-center lg:justify-self-center lg:text-center">
            <h1 id="contact-page-title" className="pb-2 font-display text-display text-ink text-velvet-md">
              {text.contact.title}
            </h1>
            <p className="font-sans text-lead text-ink">{text.contact.responseTime}</p>
            <p className="font-sans text-body text-ink-muted">{text.contactPage.invite}</p>
          </section>

          <Direct text={text} />

          <section id="form" aria-labelledby="form-title" className="form-quiet flex max-w-text flex-col gap-6">
            <h2 id="form-title" className="font-display text-heading text-ink text-velvet-sm">
              {text.contactPage.formTitle}
            </h2>
            <ContactForm text={text.contact} />
          </section>
        </div>
      </div>
    </main>
  );
}
