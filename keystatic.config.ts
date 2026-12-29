/*
 * Адмінка Keystatic і модель кейсів (docs/works.md). Мова адмінки — англійська.
 * Обов’язковість «для публікації» тут не перевіряється: у чернетці ці поля можуть бути порожні.
 */
import { collection, config, fields, type Config } from "@keystatic/core";
import { block } from "@keystatic/core/content-components";

/** Папку зі slug Keystatic додає сам: `public/images/work/<slug>/…`. */
const imageStorage = { directory: "public/images/work", publicPath: "/images/work/" };

export const repo = "NateRUSANOVA/portfolio-system";

/**
 * Опублікований сайт зберігає кейси комітами в `main`, локально — у файли проєкту.
 * `NEXT_PUBLIC_KEYSTATIC_GITHUB=1` вмикає GitHub-режим і локально.
 */
const storage: Config["storage"] =
  process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1"
    ? { kind: "github", repo }
    : { kind: "local" };

const projectTypes = [
  { label: "Real project", value: "real" },
  { label: "Study project", value: "study" },
  { label: "Concept", value: "concept" },
] as const;

/** `none` — «ще не вибрано»: у `select` завжди є якесь значення. */
const categories = [
  { label: "— Not selected —", value: "none" },
  { label: "Art direction", value: "art-direction" },
  { label: "UX/UI", value: "ux-ui" },
  { label: "Information design", value: "information-design" },
] as const;

const competencies = [
  { label: "Art direction", value: "art-direction" },
  { label: "Visual communication", value: "visual-communication" },
  { label: "Brand experience", value: "brand-experience" },
  { label: "UX research", value: "ux-research" },
  { label: "UI design", value: "ui-design" },
  { label: "Responsive design", value: "responsive-design" },
  { label: "Information design", value: "information-design" },
  { label: "Wayfinding", value: "wayfinding" },
] as const;

// Блоки редактора кейса. Зображення вставляються лише ними, тому `alt` завжди обов’язковий.

const image = (label = "Image") =>
  fields.image({ label, ...imageStorage, validation: { isRequired: true } });
const alt = (label = "Alt text") => fields.text({ label, validation: { isRequired: true } });
const caption = () => fields.text({ label: "Caption" });

const contentBlocks = {
  photo: block({
    label: "Photo",
    schema: {
      image: image(),
      alt: alt(),
      caption: caption(),
      width: fields.select({
        label: "Width",
        options: [
          { label: "Text width", value: "text" },
          { label: "Wide", value: "wide" },
          { label: "Full width", value: "full" },
        ],
        defaultValue: "text",
      }),
    },
  }),
  detail: block({
    label: "Detail",
    description: "A small image with free space next to it",
    schema: { image: image(), alt: alt(), caption: caption() },
  }),
  gallery: block({
    label: "Gallery",
    schema: {
      images: fields.array(fields.object({ image: image(), alt: alt(), caption: caption() }), {
        label: "Images (at least two)",
        itemLabel: (item) => item.fields.alt.value || "Image",
        validation: { length: { min: 2 } },
      }),
    },
  }),
  beforeAfter: block({
    label: "Before / after",
    schema: {
      before: image("Before"),
      beforeAlt: alt("Before: alt text"),
      after: image("After"),
      afterAlt: alt("After: alt text"),
      caption: caption(),
    },
  }),
  space: block({
    label: "Space",
    schema: {
      size: fields.select({
        label: "Size",
        options: [
          { label: "Small", value: "small" },
          { label: "Large", value: "large" },
        ],
        defaultValue: "small",
      }),
    },
  }),
};

/** Поля однієї мови. */
const translation = (label: string) =>
  fields.object(
    {
      title: fields.text({ label: "Title" }),
      summary: fields.text({
        label: "Summary",
        description: "Up to 160 characters",
        multiline: true,
        validation: { length: { max: 160 } },
      }),
      role: fields.text({ label: "Role" }),
      coverAlt: fields.text({ label: "Cover alt text" }),
      ogImageAlt: fields.text({
        label: "Social image alt text",
        description: "Falls back to the cover alt text",
      }),
      content: fields.markdoc({
        label: `Content (${label})`,
        // заголовок кейса — окреме поле, тому в тексті рівні починаються з другого
        options: { heading: [2, 3, 4], image: false },
        components: contentBlocks,
      }),
    },
    { label },
  );

export default config({
  storage,
  locale: "en-US",
  ui: { brand: { name: "Portfolio" } },
  collections: {
    work: collection({
      label: "Work",
      slugField: "name",
      path: "src/content/work/*/",
      // по центру — лише французький редактор; решта полів, з EN і UK, — збоку
      entryLayout: "content",
      format: { contentField: ["fr", "content"] },
      columns: ["order", "draft"],
      // кнопка «Preview» у записі (src/app/api/preview/start)
      previewUrl: "/api/preview/start?slug={slug}",
      schema: {
        name: fields.slug({
          name: { label: "Name", validation: { isRequired: true } },
          slug: {
            label: "Slug",
            description: "Type it by hand: lowercase Latin letters, digits and hyphens",
            // порожній результат: slug не складається з назви
            generate: () => "",
            validation: {
              length: { min: 1 },
              pattern: {
                regex: /^[a-z0-9]+(-[a-z0-9]+)*$/,
                message: "Use lowercase Latin letters, digits and single hyphens",
              },
            },
          },
        }),
        order: fields.integer({ label: "Order", validation: { isRequired: true } }),
        draft: fields.checkbox({ label: "Draft", defaultValue: false }),
        projectType: fields.select({
          label: "Project type",
          options: projectTypes,
          defaultValue: "concept",
        }),
        yearStart: fields.integer({ label: "Start year" }),
        yearEnd: fields.integer({ label: "End year" }),
        ongoing: fields.checkbox({ label: "Ongoing" }),
        category: fields.select({ label: "Category", options: categories, defaultValue: "none" }),
        competencies: fields.multiselect({ label: "Competencies", options: competencies }),
        tools: fields.array(fields.text({ label: "Tool" }), {
          label: "Tools",
          itemLabel: (item) => item.value || "Tool",
        }),
        cover: fields.image({
          label: "Cover",
          description: "Preferably 16:9 WebP, at least 1440 px wide",
          ...imageStorage,
        }),
        ogImage: fields.image({
          label: "Social image",
          description: "1200×630, JPG or PNG. Falls back to the cover",
          ...imageStorage,
        }),
        fr: translation("FR"),
        en: translation("EN"),
        uk: translation("UK"),
      },
    }),
  },
});
