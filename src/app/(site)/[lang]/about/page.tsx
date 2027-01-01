import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { VelvetFilters } from "@/foundations/VelvetFilters";
import { getDictionary } from "@/i18n/getDictionary";
import { isLocale } from "@/i18n/locales";
import { openGraph } from "@/seo/openGraph";

import { Approach } from "./_sections/Approach";
import { Experience } from "./_sections/Experience";
import { Intro } from "./_sections/Intro";
import { Journey } from "./_sections/Journey";
import { Story } from "./_sections/Story";
import { Tools } from "./_sections/Tools";
import { Write } from "./_sections/Write";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const text = getDictionary(lang);
  const title = text.aboutPage.metaTitle;
  const { description } = text.meta;
  return { title, description, openGraph: openGraph(lang, title, description) };
}

/** «Про мене» (docs/about.md). Шапку й футер дає спільний layout. */
export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const text = getDictionary(lang).aboutPage;

  return (
    <main className="relative isolate overflow-x-clip">
      <div aria-hidden className="grain pointer-events-none absolute inset-0 -z-10" />
      <VelvetFilters />

      {/* перший екран; угорі лишається місце для шапки */}
      <div className="px-gutter-sm pt-section-sm md:px-gutter-md md:pt-0 lg:px-gutter-lg">
        <div className="mx-auto flex max-w-content flex-col justify-center pt-8 pb-section-sm md:min-h-svh md:py-section-md lg:py-section-lg">
          <Intro text={text} />
        </div>
      </div>

      <PageSection>
        <Story text={text.story} />
      </PageSection>
      <PageSection>
        <Journey text={text.journey} />
      </PageSection>
      <PageSection>
        <Experience text={text.experience} />
      </PageSection>
      <PageSection>
        <Tools text={text.tools} />
      </PageSection>
      <PageSection>
        <Approach text={text.approach} />
      </PageSection>
      <PageSection>
        <Write href={`/${lang}/contact`} text={text.write} />
      </PageSection>
    </main>
  );
}

/** Поля, відстань між секціями й ширина контенту задаються лише тут. */
function PageSection({ children }: { children: ReactNode }) {
  return (
    <div className="px-gutter-sm pb-section-sm md:px-gutter-md md:pb-section-md lg:px-gutter-lg lg:pb-section-lg">
      <div className="mx-auto max-w-content">{children}</div>
    </div>
  );
}
