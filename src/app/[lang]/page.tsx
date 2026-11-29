import { notFound } from "next/navigation";

import { getDictionary } from "@/i18n/getDictionary";
import { isLocale } from "@/i18n/locales";

import { FirstScreen } from "./_first-screen/FirstScreen";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return <FirstScreen locale={lang} text={getDictionary(lang)} />;
}
