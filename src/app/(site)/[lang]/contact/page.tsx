import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { FirstScreenIntro } from "@/animations/FirstScreenIntro";
import { ScrollReveal } from "@/animations/ScrollReveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { VelvetFilters } from "@/foundations/VelvetFilters";
import { getDictionary } from "@/i18n/getDictionary";
import { isLocale } from "@/i18n/locales";
import { openGraph } from "@/seo/openGraph";

import { Direct } from "./_sections/Direct";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const text = getDictionary(lang);
  const title = text.contactPage.metaTitle;
  const { description } = text.meta;
  return { title, description, openGraph: openGraph(lang, title, description) };
}

/** «Контакти» (docs/contact.md). Шапку й футер дає спільний layout. */
export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const text = getDictionary(lang);

  return (
    <main className="relative isolate overflow-x-clip md:min-h-screen-min">
      <FirstScreenIntro />
      <ScrollReveal />
      <div aria-hidden className="grain pointer-events-none absolute inset-0 -z-10" />
      <VelvetFilters />

      {/* угорі лишається місце для шапки */}
      <div className="px-gutter-sm pt-section-sm pb-section-sm md:px-gutter-md md:pt-section-md md:pb-section-md lg:px-gutter-lg lg:pt-section-lg lg:pb-section-lg">
        {/* від `lg`: вступ по центру, під ним дві колонки — контакти й форма */}
        <div className="relative isolate mx-auto flex max-w-content flex-col gap-section-sm pt-8 md:pt-0 lg:grid lg:grid-cols-2 lg:content-start lg:items-start lg:gap-x-section-sm lg:gap-y-8 lg:pt-4 lg:pr-6 xl:gap-x-section-lg xl:gap-y-grid-xl xl:pt-8 xl:pr-0">
          <div aria-hidden className="pearl-light pointer-events-none absolute -top-section-md -left-section-md -z-10 size-orb-lg lg:left-1/2 lg:-translate-x-1/2" />

          <section id="top" aria-labelledby="contact-page-title" className="flex max-w-text flex-col gap-2 lg:col-span-2 lg:items-center lg:justify-self-center lg:text-center">
            <h1 data-intro="0" id="contact-page-title" className="pb-2 font-display text-display text-ink text-velvet-md">
              {text.contact.title}
            </h1>
            <p data-intro="1" className="font-sans text-lead text-ink">{text.contact.responseTime}</p>
            <p data-intro="2" className="font-sans text-body text-ink-muted">{text.contactPage.invite}</p>
          </section>

          <Direct text={text} />

          <section data-intro="4" id="form" aria-labelledby="form-title" className="form-quiet flex max-w-text flex-col gap-6">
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
