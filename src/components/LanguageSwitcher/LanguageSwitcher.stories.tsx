import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { getDictionary } from "@/i18n/getDictionary";
import { locales, type Locale } from "@/i18n/locales";

import { LanguageSwitcher } from "./LanguageSwitcher";

type LanguageSwitcherStoryArgs = {
  locale: Locale;
};

const meta = {
  title: "Components/LanguageSwitcher",
  argTypes: {
    locale: {
      name: "locale (поточна мова)",
      control: { type: "select", labels: { fr: "FR", en: "EN", uk: "UA" } },
      options: locales.map((item) => item.code),
    },
  },
  args: { locale: "fr" },
  parameters: { nextjs: { appDirectory: true } },
  render: ({ locale }) => (
    <div lang={locale}>
      <LanguageSwitcher
        options={locales.map((item) => ({ ...item, href: `#${item.code}` }))}
        activeCode={locale}
        label={getDictionary(locale).aria.language}
      />
    </div>
  ),
} satisfies Meta<LanguageSwitcherStoryArgs>;

export default meta;

export const Playground: StoryObj<typeof meta> = {};
