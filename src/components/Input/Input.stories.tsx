import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { demoTexts, localeArgType, type DemoLocale } from "../Field/demoTexts";
import { Field } from "../Field/Field";
import { Input } from "./Input";

type Args = {
  error: boolean;
  disabled: boolean;
  value: string;
  locale: DemoLocale;
};

const meta = {
  title: "Components/Input",
  argTypes: {
    error: { name: "error (помилка)", control: "boolean" },
    disabled: { name: "disabled (вимкнене)", control: "boolean" },
    value: { name: "value (значення)", control: "text" },
    locale: localeArgType,
  },
  args: {
    error: false,
    disabled: false,
    value: "",
    locale: "fr",
  },
  render: ({ error, disabled, value, locale }) => {
    const text = demoTexts[locale];

    return (
      <div lang={locale} className="max-w-text">
        <Field label={text.name} error={error ? text.nameError : undefined} errorPrefix={text.errorPrefix}>
          {/* key: щоб зміна value в Controls перемальовувала поле */}
          <Input key={value} name="name" autoComplete="name" defaultValue={value} disabled={disabled} />
        </Field>
      </div>
    );
  },
} satisfies Meta<Args>;

export default meta;

export const Playground: StoryObj<typeof meta> = {};
