import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { FirstScreenIntro } from "@/animations/FirstScreenIntro";
import { ScrollReveal } from "@/animations/ScrollReveal";
import { WorksGrid } from "@/components/sections/WorksGrid";
import { VelvetFilters } from "@/foundations/VelvetFilters";
import { getDictionary } from "@/i18n/getDictionary";
import { isLocale } from "@/i18n/locales";
import { openGraph } from "@/seo/openGraph";
import { getCases } from "@/works/getCases";

export async function generateMetadata({ params }: PageProps<"/[lang]/works">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const text = getDictionary(lang);
  const title = `${text.nav.work} — ${text.footer.name}`;
  const { description } = text.meta;
  return { title, description, openGraph: openGraph(lang, title, description) };
}

/** Список робіт (docs/works.md): опубліковані кейси за `order`. Дизайн карток ще не погоджений. */
export default async function WorksPage({ params }: PageProps<"/[lang]/works">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const text = getDictionary(lang);
  const cases = await getCases(lang);

  return (
    <main className="relative isolate overflow-x-clip md:min-h-screen-min">
      <FirstScreenIntro />
      <ScrollReveal />
      <div aria-hidden className="grain pointer-events-none absolute inset-0 -z-10" />
      <VelvetFilters />

      {/* угорі лишається місце для шапки */}
      <div className="px-gutter-sm pt-section-sm pb-section-sm md:px-gutter-md md:pt-section-md md:pb-section-md lg:px-gutter-lg lg:pt-section-lg lg:pb-section-lg">
        <section id="top" aria-labelledby="works-title" className="mx-auto flex max-w-content flex-col gap-8 pt-8 md:pt-0 lg:pt-8">
          <h1 data-intro="0" id="works-title" className="font-display text-display text-ink text-velvet-md">
            {text.nav.work}
          </h1>
          <WorksGrid locale={lang} cases={cases} headingLevel={2} introFrom={1} />
        </section>
      </div>
    </main>
  );
}
