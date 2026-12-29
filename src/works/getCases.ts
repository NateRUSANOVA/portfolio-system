import Markdoc, { type Config, type Node, type RenderableTreeNode } from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import { cacheLife } from "next/cache";

import type { Locale } from "@/i18n/locales";

import keystaticConfig from "../../keystatic.config";

/*
 * Читання кейсів Keystatic (docs/works.md). Чернетки (`draft: true`) відсіюються тут,
 * тому жодна сторінка сайту їх не отримує.
 */

const reader = createReader(process.cwd(), keystaticConfig);

export type CaseSummary = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  years: string;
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

async function readPublished() {
  const entries = await reader.collections.work.all();
  return entries
    .filter(({ entry }) => !entry.draft)
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0) || a.slug.localeCompare(b.slug));
}

type Entry = Awaited<ReturnType<typeof readPublished>>[number];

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

/** Опубліковані кейси за `order`. */
export async function getCases(locale: Locale): Promise<CaseSummary[]> {
  "use cache";
  cacheCases();

  return (await readPublished()).map((entry) => summarize(entry, locale));
}

/** Опублікований кейс із вмістом; `null` — такого немає або це чернетка. */
export async function getCase(locale: Locale, slug: string): Promise<Case | null> {
  "use cache";
  cacheCases();

  const found = (await readPublished()).find((entry) => entry.slug === slug);
  if (!found) return null;

  const { node } = await found.entry[locale].content();
  // `use cache` повертає лише прості обʼєкти, а не класи Markdoc
  const content: RenderableTreeNode = JSON.parse(JSON.stringify(Markdoc.transform(node, markdocConfig)));

  return { ...summarize(found, locale), content };
}
