import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";

import { Button, type ButtonSize, type ButtonVariant } from "./Button";

type Locale = "fr" | "en" | "uk";

// Тимчасово тут, доки не обрано бібліотеку перекладів.
// label — із docs/plan.md (7.4); disabledReason — демонстраційний текст, погоджений 29.11.2026.
const texts: Record<Locale, { label: string; disabledReason: string }> = {
  fr: {
    label: "Me contacter",
    disabledReason: "Ce bouton n’est pas encore disponible.",
  },
  en: {
    label: "Get in Touch",
    disabledReason: "This button isn’t available yet.",
  },
  uk: { label: "Зв’язатися", disabledReason: "Ця кнопка поки недоступна." },
};

type ButtonStoryArgs = {
  variant: ButtonVariant;
  size: ButtonSize;
  disabled: boolean;
  asLink: boolean;
  locale: Locale;
  onClick: () => void;
};

const meta = {
  title: "Components/Button",
  argTypes: {
    variant: {
      name: "variant (варіант)",
      control: "select",
      options: ["primary", "secondary"],
      table: { defaultValue: { summary: "primary" } },
    },
    size: {
      name: "size (розмір)",
      control: "select",
      options: ["default", "large"],
      table: { defaultValue: { summary: "default" } },
    },
    disabled: {
      name: "disabled (вимкнена)",
      control: "boolean",
      table: { defaultValue: { summary: "false" } },
    },
    asLink: {
      name: "href (посилання)",
      description:
        "Увімкніть, щоб побачити кнопку-посилання: тег `a` із тим самим виглядом. Вимкнути її не можна.",
      control: "boolean",
      table: { defaultValue: { summary: "false" } },
    },
    locale: {
      name: "locale (мова прикладу)",
      control: { type: "select", labels: { fr: "FR", en: "EN", uk: "UA" } },
      options: ["fr", "en", "uk"],
    },
    onClick: { table: { disable: true } },
  },
  args: {
    variant: "primary",
    size: "default",
    disabled: false,
    asLink: false,
    locale: "fr",
    // Кожна справжня активація зʼявляється в панелі Actions.
    onClick: fn(),
  },
  render: ({ locale, variant, size, disabled, asLink, onClick }) => (
    <div lang={locale}>
      {asLink ? (
        // Посилання не вимикається: disabled тут не діє. Якір демонстраційний, у межах історії.
        <Button href="#contact" variant={variant} size={size} onClick={onClick}>
          {texts[locale].label}
        </Button>
      ) : (
        <Button
          variant={variant}
          size={size}
          disabled={disabled}
          disabledReason={texts[locale].disabledReason}
          onClick={onClick}
        >
          {texts[locale].label}
        </Button>
      )}
    </div>
  ),
} satisfies Meta<ButtonStoryArgs>;

export default meta;

export const Playground: StoryObj<typeof meta> = {};
