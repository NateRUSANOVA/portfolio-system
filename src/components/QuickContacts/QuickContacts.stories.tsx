import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { getDictionary } from "@/i18n/getDictionary";
import { locales, type Locale } from "@/i18n/locales";

import { QuickContacts, type QuickContactId } from "./QuickContacts";

const ids: QuickContactId[] = ["email", "whatsapp"];

type QuickContactsStoryArgs = {
  compact: boolean;
  locale: Locale;
};

const meta = {
  title: "Components/QuickContacts",
  argTypes: {
    compact: { name: "compact (менший значок)", control: "boolean" },
    locale: {
      name: "locale (мова прикладу)",
      control: { type: "select", labels: { fr: "FR", en: "EN", uk: "UA" } },
      options: locales.map((item) => item.code),
    },
  },
  args: { compact: false, locale: "fr" },
  render: ({ compact, locale }) => {
    const text = getDictionary(locale);
    return (
      <div lang={locale}>
        <QuickContacts
          compact={compact}
          label={text.aria.contacts}
          items={ids.map((id) => ({ id, href: "#contact", ...text.contacts[id] }))}
        />
      </div>
    );
  },
} satisfies Meta<QuickContactsStoryArgs>;

export default meta;

export const Playground: StoryObj<typeof meta> = {};
