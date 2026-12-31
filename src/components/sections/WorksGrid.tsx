import placeholder from "@/assets/work-card-cover.jpg";
import { WorkCard } from "@/components/WorkCard/WorkCard";
import { getDictionary } from "@/i18n/getDictionary";
import type { Locale } from "@/i18n/locales";
import type { CaseSummary } from "@/works/getCases";

/** Стовпців стільки, скільки проєктів, але не більше трьох: порожніх колонок немає. */
const columns = {
  // один проєкт не розтягується на всю ширину сторінки
  1: { list: "max-w-text grid-cols-1", sizes: "(min-width: 48rem) 40rem, 100vw" },
  2: { list: "grid-cols-1 md:grid-cols-2", sizes: "(min-width: 48rem) 50vw, 100vw" },
  3: { list: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3", sizes: "(min-width: 64rem) 33vw, (min-width: 48rem) 50vw, 100vw" },
} as const;

/** Картки проєктів із Keystatic: список робіт, головна та «Інші проєкти». Вигляд тимчасовий. */
type Props = { locale: Locale; cases: CaseSummary[]; headingLevel?: 2 | 3; introFrom?: number };

export function WorksGrid({ locale, cases, headingLevel = 3, introFrom }: Props) {
  if (!cases.length) return null;
  const { list, sizes } = columns[Math.min(cases.length, 3) as 1 | 2 | 3];
  const names: Record<string, string> = getDictionary(locale).works.competencies;

  return (
    <ul className={`grid gap-grid-sm lg:gap-grid-lg ${list}`}>
      {cases.map((item, index) => (
        // три картки у двох стовпцях: остання займає весь ряд
        <li key={item.slug} data-intro={introFrom === undefined ? undefined : introFrom + index} className={`grid ${cases.length === 3 && index === 2 ? "md:col-span-2 lg:col-span-1" : ""}`}>
          <WorkCard
            href={`/${locale}/works/${item.slug}`}
            title={item.title}
            description={item.summary}
            role={item.role}
            years={item.years}
            tags={item.competencies.map((value) => names[value]).filter(Boolean)}
            // розміри — лише підказка браузеру: картка сама обрізає обкладинку, не розтягуючи
            cover={item.cover ? { src: item.cover, width: 1600, height: 900 } : placeholder}
            coverAlt={item.cover ? item.coverAlt : ""}
            sizes={sizes}
            headingLevel={headingLevel}
          />
        </li>
      ))}
    </ul>
  );
}
