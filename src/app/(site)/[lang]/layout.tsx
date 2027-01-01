import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Footer } from "@/components/sections/Footer";
import { getDictionary } from "@/i18n/getDictionary";
import { isLocale, locales } from "@/i18n/locales";

import { openGraph } from "@/seo/openGraph";

import { fontVariableClasses } from "../../fonts";
import { DocumentTransition, PageTransition } from "./_shared/PageTransition";
import { PreviewBanner } from "./_shared/PreviewBanner";
import { SiteHeader } from "./_shared/SiteHeader";
import "../../globals.css";

export function generateStaticParams() {
  return locales.map(({ code }) => ({ lang: code }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  return { ...meta, openGraph: openGraph(lang, meta.title, meta.description) };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const text = getDictionary(lang);

  return (
    <DocumentTransition>
      <html lang={lang} className={fontVariableClasses.join(" ")}>
        <body>
          <PageTransition />
          <PreviewBanner locale={lang} text={text.preview} />
          {/* нульова висота: шапка лежить поверх верху сторінки й лишається на місці під час прокручування */}
          <div className="sticky top-0 z-20 h-0">
            <SiteHeader locale={lang} text={text} />
          </div>
          <div className="relative">{children}</div>
          {/* поля й ширина футера такі самі, як у секцій сторінки */}
          <div className="px-gutter-sm pb-gutter-sm md:px-gutter-md md:pb-gutter-md lg:px-gutter-lg lg:pb-gutter-lg">
            <div className="mx-auto max-w-content">
              <Footer locale={lang} text={text.footer} nav={text.nav} />
            </div>
          </div>
        </body>
      </html>
    </DocumentTransition>
  );
}
