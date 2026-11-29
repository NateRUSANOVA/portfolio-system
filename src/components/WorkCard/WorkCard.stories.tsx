import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import cover from "@/assets/work-card-cover.jpg";
import { WorkCard } from "./WorkCard";

type Locale = "fr" | "en" | "uk";

// Нейтральні демонстраційні тексти, погоджені 29.11.2026. Тимчасово тут, доки не обрано бібліотеку перекладів.
const texts: Record<Locale, { title: string; description: string }> = {
  fr: { title: "Titre du projet", description: "Brève description du projet." },
  en: { title: "Project title", description: "A short description of the project." },
  uk: { title: "Назва проєкту", description: "Короткий опис проєкту." },
};

type WorkCardStoryArgs = {
  locale: Locale;
  headingLevel: 2 | 3;
  longText: boolean;
};

const repeat = (text: string, times: number) => Array(times).fill(text).join(" ");

const meta = {
  title: "Components/WorkCard",
  argTypes: {
    locale: {
      name: "locale (мова прикладу)",
      control: { type: "select", labels: { fr: "FR", en: "EN", uk: "UA" } },
      options: ["fr", "en", "uk"],
    },
    longText: {
      name: "довгий текст (перевірка переносу)",
      control: "boolean",
      table: { defaultValue: { summary: "false" } },
    },
    headingLevel: {
      name: "headingLevel (рівень заголовка)",
      control: "select",
      options: [2, 3],
      table: { defaultValue: { summary: "3" } },
    },
  },
  args: { locale: "fr", longText: false, headingLevel: 3 },
  parameters: { nextjs: { appDirectory: true } },
  render: ({ locale, longText, headingLevel }) => (
    // Сітка показує картку в такій ширині, яку вона матиме серед інших робіт.
    <div
      lang={locale}
      className="grid max-w-content grid-cols-1 gap-grid-sm md:grid-cols-2 lg:grid-cols-3 lg:gap-grid-lg"
    >
      <WorkCard
        href="#"
        cover={cover}
        headingLevel={headingLevel}
        title={longText ? repeat(texts[locale].title, 3) : texts[locale].title}
        description={longText ? repeat(texts[locale].description, 5) : texts[locale].description}
      />
    </div>
  ),
} satisfies Meta<WorkCardStoryArgs>;

export default meta;

export const Playground: StoryObj<typeof meta> = {};
