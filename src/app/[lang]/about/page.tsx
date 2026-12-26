import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { VelvetFilters } from "@/foundations/VelvetFilters";
import { getDictionary } from "@/i18n/getDictionary";
import { isLocale } from "@/i18n/locales";

import { Approach } from "./_sections/Approach";
import { Experience } from "./_sections/Experience";
import { Intro } from "./_sections/Intro";
import { Journey } from "./_sections/Journey";
import { Story } from "./_sections/Story";
import { Write } from "./_sections/Write";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const text = getDictionary(lang);
  return { title: text.aboutPage.metaTitle, description: text.meta.description };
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

      {/* перший екран: заввишки з шар шапки; від md праворуч лишає місце для меню й мов */}
      <div className="px-gutter-sm pt-section-sm md:grid md:min-h-screen-min md:grid-cols-3 md:px-gutter-md md:pt-0 lg:px-gutter-lg xl:grid-cols-4">
        <div className="flex w-full max-w-content flex-col justify-center pt-8 pb-section-sm md:col-span-2 md:min-h-svh md:py-section-md xl:col-span-3">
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
        <Approach text={text.approach} />
      </PageSection>
      <PageSection>
        <Write href={`/${lang}#contact`} text={text.write} />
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
