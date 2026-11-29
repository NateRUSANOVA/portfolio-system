import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getDictionary } from "@/i18n/getDictionary";
import { isLocale, locales } from "@/i18n/locales";

import { fontVariableClasses } from "../fonts";
import "../globals.css";

export function generateStaticParams() {
  return locales.map(({ code }) => ({ lang: code }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? getDictionary(lang).meta : {};
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang} className={fontVariableClasses.join(" ")}>
      <body>{children}</body>
    </html>
  );
}
