import Markdoc, { type Config, type Node, type RenderableTreeNode } from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import { cacheLife } from "next/cache";

import type { Locale } from "@/i18n/locales";

import keystaticConfig from "../../keystatic.config";
import { getPreview, type Preview } from "./preview";

/*
 * Читання кейсів Keystatic (docs/works.md). Чернетки (`draft: true`) відсіюються тут,
 * тому жодна сторінка сайту їх не отримує. Виняток — авторизований Preview (`preview.ts`):
 * дані з GitHub, разом із чернетками, без кешу.
 */

const reader = createReader(process.cwd(), keystaticConfig);

export type CaseSummary = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  years: string;
  /** Значення поля `competencies`; назви — `works.competencies` у словниках. */
  competencies: readonly string[];
  tools: readonly string[];
  /** Шлях у `public/`; `null` — обкладинки ще немає. */
  cover: string | null;
  coverAlt: string;
  socialImage: string | null;
  socialImageAlt: string;
};

export type Case = CaseSummary & { content: RenderableTreeNode };

/** У dev зміни з адмінки видно одразу; у збірці дані читаються один раз. */
function cacheCases() {
  if (process.env.NODE_ENV === "development") cacheLife({ stale: 300, revalidate: 1, expire: 3600 });
  else cacheLife("max");
}

async function readEntries(source: Preview["reader"], withDrafts = false) {
  const entries = await source.collections.work.all();
  return entries
    .filter(({ entry }) => withDrafts || !entry.draft)
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0) || a.slug.localeCompare(b.slug));
}

type Entry = Awaited<ReturnType<typeof readEntries>>[number];

function summarize({ slug, entry }: Entry, locale: Locale): CaseSummary {
  const text = entry[locale];
  const { yearStart, yearEnd, ongoing } = entry;
  const end = ongoing ? "" : yearEnd;

  return {
    slug,
    // без перекладу назви лишається назва з адмінки
    title: text.title || entry.name,
    summary: text.summary,
    role: text.role,
    years: !yearStart ? "" : ongoing ? `${yearStart} —` : end && end !== yearStart ? `${yearStart}–${end}` : `${yearStart}`,
    competencies: entry.competencies,
    tools: entry.tools.filter(Boolean),
    cover: entry.cover,
    coverAlt: text.coverAlt,
    socialImage: entry.ogImage ?? entry.cover,
    socialImageAlt: text.ogImageAlt || text.coverAlt,
  };
}

// Вузли Markdoc віддаються під власними назвами: вигляд їм задає `CaseContent`.
const { nodes } = Markdoc;
const blockTag = (render: string, attributes: string[]) => ({
  render,
  selfClosing: true,
  attributes: Object.fromEntries(attributes.map((name) => [name, { type: name === "images" ? Array : String }])),
});

const markdocConfig: Config = {
  nodes: {
    document: { ...nodes.document, render: "Body" },
    paragraph: { ...nodes.paragraph, render: "P" },
    heading: {
      ...nodes.heading,
      transform: (node: Node, config: Config) =>
        new Markdoc.Tag("Heading", { level: node.attributes.level }, node.transformChildren(config)),
    },
    list: {
      ...nodes.list,
      transform: (node: Node, config: Config) =>
        new Markdoc.Tag("List", { ordered: node.attributes.ordered }, node.transformChildren(config)),
    },
    item: { ...nodes.item, render: "Item" },
    link: { ...nodes.link, render: "Anchor" },
    blockquote: { ...nodes.blockquote, render: "Quote" },
    hr: { ...nodes.hr, render: "Rule" },
    code: { ...nodes.code, render: "Code" },
    fence: { ...nodes.fence, render: "Fence" },
  },
  tags: {
    photo: blockTag("Photo", ["image", "alt", "caption", "width"]),
    detail: blockTag("Detail", ["image", "alt", "caption"]),
    gallery: blockTag("Gallery", ["images"]),
    beforeAfter: blockTag("BeforeAfter", ["before", "beforeAlt", "after", "afterAlt", "caption"]),
    space: blockTag("Space", ["size"]),
  },
};

async function buildCase(entry: Entry, locale: Locale): Promise<Case> {
  const { node } = await entry.entry[locale].content();
  // `use cache` повертає лише прості обʼєкти, а не класи Markdoc
  const content: RenderableTreeNode = JSON.parse(JSON.stringify(Markdoc.transform(node, markdocConfig)));

  return { ...summarize(entry, locale), content };
}

/** Замінює шляхи картинок кейса на адреси з GitHub. */
function withImages<T>(data: T, imageUrl: Preview["imageUrl"]): T {
  const keys = ["cover", "socialImage", "image", "before", "after"];
  return JSON.parse(JSON.stringify(data), (key, value) =>
    keys.includes(key) && typeof value === "string" && value.startsWith("/images/") ? imageUrl(value) : value,
  );
}

/** Опубліковані кейси за `order`. Для `generateStaticParams`, де запиту відвідувача ще немає. */
export async function getPublishedCases(locale: Locale): Promise<CaseSummary[]> {
  "use cache";
  cacheCases();

  return (await readEntries(reader)).map((entry) => summarize(entry, locale));
}

async function getPublishedCase(locale: Locale, slug: string): Promise<Case | null> {
  "use cache";
  cacheCases();

  const found = (await readEntries(reader)).find((entry) => entry.slug === slug);
  return found ? buildCase(found, locale) : null;
}

/** Кейси для сторінок: опубліковані, а в Preview — усі, разом із чернетками. */
export async function getCases(locale: Locale): Promise<CaseSummary[]> {
  const preview = await getPreview();
  if (!preview) return getPublishedCases(locale);

  const entries = await readEntries(preview.reader, true);
  return withImages(entries.map((entry) => summarize(entry, locale)), preview.imageUrl);
}

/** Кейс із вмістом; `null` — такого немає або це чернетка поза Preview. */
export async function getCase(locale: Locale, slug: string): Promise<Case | null> {
  const preview = await getPreview();
  if (!preview) return getPublishedCase(locale, slug);

  const found = (await readEntries(preview.reader, true)).find((entry) => entry.slug === slug);
  return found ? withImages(await buildCase(found, locale), preview.imageUrl) : null;
}
