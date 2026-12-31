import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { FirstScreenIntro } from "@/animations/FirstScreenIntro";
import { ScrollReveal } from "@/animations/ScrollReveal";
import placeholder from "@/assets/work-card-cover.jpg";
import { OtherWorksSection } from "@/components/sections/OtherWorksSection";
import { VelvetFilters } from "@/foundations/VelvetFilters";
import { getDictionary } from "@/i18n/getDictionary";
import { defaultLocale, isLocale } from "@/i18n/locales";
import { openGraph } from "@/seo/openGraph";
import { getCase, getCases, getPublishedCases } from "@/works/getCases";

import { CaseContent } from "./_content/CaseContent";

// Адреса кейса відома лише під час переходу: сторінка чекає на дані замість показу порожньої
// заготовки. Без цього `next dev` показує Insight.
export const instant = false;

export async function generateStaticParams() {
  const cases = await getPublishedCases(defaultLocale);
  // Cache Components вимагає хоча б один параметр: заглушка веде на 404
  return cases.length ? cases.map(({ slug }) => ({ slug })) : [{ slug: "__none__" }];
}

export async function generateMetadata({ params }: PageProps<"/[lang]/works/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const item = await getCase(lang, slug);
  if (!item) return {};

  const title = `${item.title} — ${getDictionary(lang).footer.name}`;
  const description = item.summary || undefined;
  // власна картинка кейса (OG або обкладинка), інакше тимчасова
  const image = item.socialImage ? { url: item.socialImage, alt: item.socialImageAlt } : undefined;
  return { title, description, openGraph: openGraph(lang, title, description, image) };
}

/** Сторінка кейса (docs/works.md). Чернетка чи невідома адреса — 404. */
export default async function CasePage({ params }: PageProps<"/[lang]/works/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();

  const item = await getCase(lang, slug);
  if (!item) notFound();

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
        <article id="top" className="mx-auto flex max-w-content flex-col gap-8 pt-8 md:pt-0 lg:pt-8">
          <Link
            data-intro="3"
            href={`/${lang}/works`}
            className="inline-flex min-h-tap items-center self-start rounded-control font-sans text-switch text-ink-muted underline-offset-4 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {text.nav.work}
          </Link>

          <header className="flex max-w-text flex-col gap-4">
            <h1 data-intro="0" className="font-display text-display text-ink text-velvet-md wrap-break-word">{item.title}</h1>
            {item.summary && <p data-intro="1" className="font-sans text-lead text-ink">{item.summary}</p>}
            {[item.role, item.years, item.tools.join(", ")].filter(Boolean).map((line) => (
              <p key={line} data-intro="2" className="font-sans text-caption text-ink-muted">
                {line}
              </p>
            ))}
          </header>

          <div data-intro="4">
            {item.cover ? (
              // обкладинка без обрізання, зі своїми пропорціями
              <Image src={item.cover} alt={item.coverAlt} width={1600} height={900} sizes="100vw" preload className="h-auto w-full rounded-card" />
            ) : (
              <Image src={placeholder} alt="" sizes="100vw" preload className="aspect-cover w-full max-w-text rounded-card object-cover" />
            )}
          </div>

          <CaseContent content={item.content} />
        </article>

        {cases.length > 1 && (
          <div className="mx-auto max-w-content pt-section-sm md:pt-section-md lg:pt-section-lg">
            <OtherWorksSection locale={lang} text={text.works} cases={cases} current={slug} />
          </div>
        )}
      </div>
    </main>
  );
}
