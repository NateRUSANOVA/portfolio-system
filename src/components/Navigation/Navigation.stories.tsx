import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { getDictionary } from "@/i18n/getDictionary";
import type { Locale } from "@/i18n/locales";

import { Navigation } from "./Navigation";

const ids = ["home", "expertise", "about", "contact"] as const;
type ItemId = (typeof ids)[number];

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
        labels: { home: "1 — головна", expertise: "2 — компетенції", about: "3 — про мене", contact: "4 — контакти", none: "жоден" },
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
  args: { activeItem: "home", align: "start", locale: "fr" },
  parameters: { nextjs: { appDirectory: true } },
  render: ({ activeItem, align, locale }) => {
    const text = getDictionary(locale);
    return (
      <div lang={locale} className="flex flex-col gap-6">
        <div className={align === "end" ? "flex justify-end" : "flex justify-start"}>
          <Navigation
            items={ids.map((id) => ({ id, href: `#${id}`, label: text.nav[id] }))}
            activeId={activeItem}
            label={text.aria.nav}
            menuLabel={text.nav.menu}
            align={align}
          />
        </div>
        {/* Умовний вміст сторінки: на ньому видно, що відкрите меню лягає поверх, а не зсуває його. */}
        <p className="max-w-text font-sans text-lead text-ink-muted">{text.meta.description}</p>
        <div aria-hidden className="aspect-cover max-w-text rounded-card bg-surface" />
      </div>
    );
  },
} satisfies Meta<NavigationStoryArgs>;

export default meta;

export const Playground: StoryObj<typeof meta> = {};
