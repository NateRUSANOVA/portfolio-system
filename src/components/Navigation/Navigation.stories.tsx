import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Navigation } from "./Navigation";

type Locale = "fr" | "en" | "uk";
type ItemId = "work" | "about" | "contact";

// Тимчасово тут, доки не обрано бібліотеку перекладів.
// Пункти, назва навігації та текст під меню — із docs/plan.md (7.4);
// напис кнопки меню погоджений 29.11.2026.
const texts: Record<
  Locale,
  { label: string; menu: string; items: Record<ItemId, string>; content: string }
> = {
  fr: {
    label: "Navigation principale",
    menu: "Menu",
    items: { work: "Voir mes projets", about: "À propos de moi", contact: "Me contacter" },
    content: "Allier beauté et sens par la simplicité.",
  },
  en: {
    label: "Main",
    menu: "Menu",
    items: { work: "Explore My Work", about: "About me", contact: "Get in Touch" },
    content: "Bringing beauty and purpose together through simplicity.",
  },
  uk: {
    label: "Головна навігація",
    menu: "Меню",
    items: { work: "Мої роботи", about: "Про мене", contact: "Зв’язатися" },
    content: "Поєднувати красу й сенс через простоту.",
  },
};

const ids: ItemId[] = ["work", "about", "contact"];

type NavigationStoryArgs = {
  activeItem: ItemId | "none";
  align: "start" | "end";
  locale: Locale;
};

const meta = {
  title: "Components/Navigation",
  argTypes: {
    activeItem: {
      name: "активний пункт",
      control: {
        type: "select",
        labels: { work: "1 — роботи", about: "2 — про мене", contact: "3 — контакт", none: "жоден" },
      },
      options: [...ids, "none"],
    },
    align: {
      name: "align (вирівнювання)",
      control: "select",
      options: ["start", "end"],
      table: { defaultValue: { summary: "start" } },
    },
    locale: {
      name: "locale (мова прикладу)",
      control: { type: "select", labels: { fr: "FR", en: "EN", uk: "UA" } },
      options: ["fr", "en", "uk"],
    },
  },
  args: { activeItem: "work", align: "start", locale: "fr" },
  parameters: { nextjs: { appDirectory: true } },
  render: ({ activeItem, align, locale }) => (
    <div lang={locale} className="flex max-w-text flex-col gap-6">
      <div className={align === "end" ? "flex justify-end" : "flex justify-start"}>
        <Navigation
          items={ids.map((id) => ({ id, href: `#${id}`, label: texts[locale].items[id] }))}
          activeId={activeItem}
          label={texts[locale].label}
          menuLabel={texts[locale].menu}
          align={align}
        />
      </div>
      {/* Умовний вміст сторінки: на ньому видно, що відкрите меню лягає поверх, а не зсуває його. */}
      <p className="font-sans text-lead text-ink-muted">{texts[locale].content}</p>
      <div aria-hidden className="aspect-cover rounded-card bg-surface" />
    </div>
  ),
} satisfies Meta<NavigationStoryArgs>;

export default meta;

export const Playground: StoryObj<typeof meta> = {};
