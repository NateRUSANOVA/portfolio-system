import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { getDictionary } from "@/i18n/getDictionary";
import { isLocale } from "@/i18n/locales";

import { ExpertiseSection } from "@/components/sections/ExpertiseSection";

import { FirstScreen } from "./_first-screen/FirstScreen";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const text = getDictionary(lang);

  return (
    <main>
      <FirstScreen locale={lang} text={text} />
      <PageSection>
        <ExpertiseSection text={text.expertise} />
      </PageSection>
    </main>
  );
}

/** Сторінкова обгортка: поля, відстань між секціями й ширина контенту задаються лише тут. */
function PageSection({ children }: { children: ReactNode }) {
  return (
    <div className="px-gutter-sm py-section-sm md:px-gutter-md md:py-section-md lg:px-gutter-lg lg:py-section-lg">
      <div className="mx-auto max-w-content">{children}</div>
    </div>
  );
}
