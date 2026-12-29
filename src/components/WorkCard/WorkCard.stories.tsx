import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import cover from "@/assets/work-card-cover.jpg";
import { getDictionary } from "@/i18n/getDictionary";
import { WorkCard } from "./WorkCard";

type Locale = "fr" | "en" | "uk";

// Нейтральні демонстраційні тексти, погоджені 29.11.2026. Тимчасово тут, доки не обрано бібліотеку перекладів.
const texts: Record<Locale, { title: string; description: string; role: string }> = {
  fr: { title: "Titre du projet", description: "Brève description du projet.", role: "Rôle dans le projet" },
  en: { title: "Project title", description: "A short description of the project.", role: "Role in the project" },
  uk: { title: "Назва проєкту", description: "Короткий опис проєкту.", role: "Роль у проєкті" },
};

type WorkCardStoryArgs = {
  locale: Locale;
  headingLevel: 2 | 3;
  longText: boolean;
  showDetails: boolean;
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
    showDetails: {
      name: "роль, рік і теги",
      control: "boolean",
      table: { defaultValue: { summary: "true" } },
    },
    headingLevel: {
      name: "headingLevel (рівень заголовка)",
      control: "select",
      options: [2, 3],
      table: { defaultValue: { summary: "3" } },
    },
  },
  args: { locale: "fr", longText: false, showDetails: true, headingLevel: 3 },
  parameters: { nextjs: { appDirectory: true } },
  render: ({ locale, longText, showDetails, headingLevel }) => (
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
        role={showDetails ? texts[locale].role : undefined}
        years={showDetails ? "2026" : undefined}
        tags={showDetails ? Object.values(getDictionary(locale).works.competencies).slice(0, longText ? 8 : 3) : undefined}
      />
    </div>
  ),
} satisfies Meta<WorkCardStoryArgs>;

export default meta;

export const Playground: StoryObj<typeof meta> = {};
