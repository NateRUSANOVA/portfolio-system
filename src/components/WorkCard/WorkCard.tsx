import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ComponentProps } from "react";

export type WorkCardProps = {
  /** Куди веде картка. */
  href: ComponentProps<typeof Link>["href"];
  /** Назва роботи, уже перекладена. */
  title: string;
  /** Короткий опис, уже перекладений. */
  description: string;
  /** Роль у проєкті, уже перекладена. Порожня — не показується. */
  role?: string;
  /** Рік або проміжок років. */
  years?: string;
  /** Теги, уже перекладені. Не клікабельні. */
  tags?: readonly string[];
  /** Обкладинка, імпортована з `src/assets`. */
  cover: StaticImageData;
  /** Опис обкладинки. Порожній, якщо зображення нічого не додає до назви. */
  coverAlt?: string;
  /** Рівень заголовка на сторінці. */
  headingLevel?: 2 | 3;
  /** Ширина обкладинки на екрані, щоб браузер брав файл відповідного розміру. */
  sizes?: string;
};

const card = [
  "group relative flex min-w-0 flex-col gap-3 rounded-card border border-ink-muted bg-surface p-3 shadow-raised",
  "transition duration-quiet ease-quiet motion-reduce:transition-none",
  "hover:border-accent hover:shadow-glow active:shadow-pressed",
  "motion-safe:hover:-translate-y-1 motion-safe:active:translate-y-0",
  "has-focus-visible:border-accent has-focus-visible:shadow-glow",
  "outline-accent has-focus-visible:outline-2 has-focus-visible:outline-offset-2",
].join(" ");

// Посилання розтягнуте на всю картку (after:*), а його назвою для диктора лишається тільки title.
const link = [
  "underline decoration-transparent decoration-1 underline-offset-8",
  "transition duration-quiet ease-quiet motion-reduce:transition-none",
  "group-hover:decoration-accent focus-visible:decoration-accent focus-visible:outline-hidden",
  "after:absolute after:inset-0 after:rounded-card",
].join(" ");

/** Клікабельна картка роботи: обкладинка, назва, роль і рік, короткий опис, теги. */
export function WorkCard({
  href,
  title,
  description,
  role,
  years,
  tags = [],
  cover,
  coverAlt = "",
  headingLevel = 3,
  sizes = "(min-width: 64rem) 33vw, (min-width: 48rem) 50vw, 100vw",
}: WorkCardProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <article className={card}>
      <Image
        src={cover}
        alt={coverAlt}
        sizes={sizes}
        className="aspect-cover w-full rounded-card object-cover"
      />
      <div className="flex flex-col gap-2 px-3 pt-2 pb-3">
        <Heading className="font-display text-heading text-ink wrap-break-word hyphens-auto">
          <Link href={href} className={link}>
            {title}
          </Link>
        </Heading>
        {(role || years) && (
          <p className="flex flex-wrap gap-x-4 gap-y-2 font-sans text-caption text-ink wrap-break-word">
            {role && <span>{role}</span>}
            {years && <span>{years}</span>}
          </p>
        )}
        <p className="font-sans text-body text-ink-muted wrap-break-word">{description}</p>
        {tags.length > 0 && (
          <ul className="flex flex-wrap gap-2 pt-2">
            {tags.map((tag) => (
              <li key={tag} className="rounded-control border border-line px-3 py-2 font-sans text-caption text-ink-muted wrap-break-word">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
