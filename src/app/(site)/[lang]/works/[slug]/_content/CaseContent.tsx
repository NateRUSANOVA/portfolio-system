import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import Image from "next/image";
import * as React from "react";
import type { ReactNode } from "react";

/*
 * Вміст кейса: абзаци, заголовки, списки, посилання та блоки редактора.
 * Оформлення нейтральне: фінальний дизайн сторінки кейса ще не погоджений.
 */

type Picture = { image: string; alt: string; caption?: string };
type Children = { children?: ReactNode };

/** Зображення за шириною колонки зі своїми пропорціями. */
function Figure({ image, alt, caption }: Picture) {
  return (
    <figure className="flex flex-col gap-2">
      <Image src={image} alt={alt} width={1600} height={900} sizes="(min-width: 64rem) 66vw, 100vw" className="h-auto w-full rounded-card" />
      {caption && <figcaption className="font-sans text-caption text-ink-muted">{caption}</figcaption>}
    </figure>
  );
}

const components = {
  Body: ({ children }: Children) => <div className="flex flex-col gap-6">{children}</div>,
  P: ({ children }: Children) => <p className="max-w-text font-sans text-body text-ink">{children}</p>,
  Heading: ({ level, children }: Children & { level: number }) => {
    const Tag = level === 2 ? "h2" : level === 3 ? "h3" : "h4";
    return <Tag className={`font-display text-ink ${level === 2 ? "text-heading" : "text-lead"}`}>{children}</Tag>;
  },
  List: ({ ordered, children }: Children & { ordered: boolean }) => {
    const Tag = ordered ? "ol" : "ul";
    return <Tag className={`max-w-text pl-6 font-sans text-body text-ink ${ordered ? "list-decimal" : "list-disc"}`}>{children}</Tag>;
  },
  Item: ({ children }: Children) => <li>{children}</li>,
  Anchor: ({ href, title, children }: Children & { href: string; title?: string }) => (
    <a href={href} title={title} className="rounded-control underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
      {children}
    </a>
  ),
  Quote: ({ children }: Children) => <blockquote className="border-l border-line pl-6">{children}</blockquote>,
  Rule: () => <hr className="border-line/50" />,
  Code: ({ content, children }: Children & { content?: string }) => <code>{content ?? children}</code>,
  Fence: ({ children }: Children) => <pre className="overflow-x-auto font-sans text-caption text-ink">{children}</pre>,
  Photo: (props: Picture) => <Figure {...props} />,
  Detail: (props: Picture) => (
    <div className="w-full md:w-1/2">
      <Figure {...props} />
    </div>
  ),
  Gallery: ({ images = [] }: { images?: Picture[] }) => (
    <div className="grid gap-grid-sm md:grid-cols-2">
      {images.map((picture) => (
        <Figure key={picture.image} {...picture} />
      ))}
    </div>
  ),
  BeforeAfter: (props: { before: string; beforeAlt: string; after: string; afterAlt: string; caption?: string }) => (
    <figure className="flex flex-col gap-2">
      <div className="grid gap-grid-sm md:grid-cols-2">
        <Figure image={props.before} alt={props.beforeAlt} />
        <Figure image={props.after} alt={props.afterAlt} />
      </div>
      {props.caption && <figcaption className="font-sans text-caption text-ink-muted">{props.caption}</figcaption>}
    </figure>
  ),
  Space: ({ size }: { size?: string }) => <div aria-hidden className={size === "large" ? "h-section-md" : "h-section-sm"} />,
};

export function CaseContent({ content }: { content: RenderableTreeNode }) {
  return Markdoc.renderers.react(content, React, { components });
}
