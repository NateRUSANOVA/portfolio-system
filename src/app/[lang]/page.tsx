import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { getDictionary } from "@/i18n/getDictionary";
import { isLocale } from "@/i18n/locales";

import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SectionTransition } from "@/components/sections/SectionTransition";
import { Footer } from "@/components/sections/Footer";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";

import { FirstScreen } from "./_first-screen/FirstScreen";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const text = getDictionary(lang);

  return (
    <>
      <main>
        <FirstScreen locale={lang} text={text} />
        <PageSection>
          <ExpertiseSection text={text.expertise} />
        </PageSection>
        <SectionTransition />
        <PageSection joined>
          <AboutSection text={text.about} />
        </PageSection>
        <PageSection joined>
          <ContactSection text={text} />
        </PageSection>
      </main>
      <div className="px-gutter-sm pb-gutter-sm md:px-gutter-md md:pb-gutter-md lg:px-gutter-lg lg:pb-gutter-lg">
        <div className="mx-auto max-w-content">
          <Footer locale={lang} text={text.footer} />
        </div>
      </div>
    </>
  );
}

/** Сторінкова обгортка: поля, відстань між секціями й ширина контенту задаються лише тут. */
/** `joined` — секція одразу після іншої: без верхнього відступу, щоб проміжок не подвоювався. */
function PageSection({ children, joined = false }: { children: ReactNode; joined?: boolean }) {
  const top = joined ? "pt-0" : "pt-section-sm md:pt-section-md lg:pt-section-lg";
  return (
    <div className={`px-gutter-sm pb-section-sm md:px-gutter-md md:pb-section-md lg:px-gutter-lg lg:pb-section-lg ${top}`}>
      <div className="mx-auto max-w-content">{children}</div>
    </div>
  );
}
