import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { getDictionary } from "@/i18n/getDictionary";
import type { Locale } from "@/i18n/locales";

import { Input } from "../Input/Input";
import { Textarea } from "../Textarea/Textarea";
import { localeArgType } from "./storyLocale";
import { Field } from "./Field";

type Args = {
  control: "input" | "textarea";
  hint: boolean;
  error: boolean;
  disabled: boolean;
  value: string;
  locale: Locale;
};

const meta = {
  title: "Components/Field",
  argTypes: {
    control: { name: "control (поле)", control: "select", options: ["input", "textarea"] },
    hint: { name: "hint (підказка)", control: "boolean" },
    error: { name: "error (помилка)", control: "boolean" },
    disabled: { name: "disabled (вимкнене)", control: "boolean" },
    value: { name: "value (значення)", control: "text" },
    locale: localeArgType,
  },
  args: {
    control: "textarea",
    hint: true,
    error: false,
    disabled: false,
    value: "",
    locale: "fr",
  },
  render: ({ control, hint, error, disabled, value, locale }) => {
    const text = getDictionary(locale).contact;
    const multiline = control === "textarea";
    const Control = multiline ? Textarea : Input;

    return (
      <div lang={locale} className="max-w-text">
        <Field
          label={multiline ? text.fields.message : text.fields.name}
          hint={hint ? text.hint : undefined}
          error={error ? (multiline ? text.errors.messageEmpty : text.errors.nameEmpty) : undefined}
          errorPrefix={text.errorPrefix}
        >
          <Control key={`${control}-${value}`} defaultValue={value} disabled={disabled} />
        </Field>
      </div>
    );
  },
} satisfies Meta<Args>;

export default meta;

export const Playground: StoryObj<typeof meta> = {};
