// Тексти прикладів — затверджені (docs/homepage.md, 8.4). Коли в словниках з’явиться блок
// `contact` (сесія Contact), історії братимуть їх через getDictionary.
export type DemoLocale = "fr" | "en" | "uk";

export const demoTexts = {
  fr: {
    name: "Nom",
    message: "Message",
    hint: "1\u00a0000 caractères maximum.",
    errorPrefix: "Erreur\u00a0:",
    nameError: "Indiquez votre nom.",
    messageError: "Écrivez votre message.",
  },
  en: {
    name: "Name",
    message: "Message",
    hint: "Maximum 1,000 characters.",
    errorPrefix: "Error:",
    nameError: "Enter your name.",
    messageError: "Write your message.",
  },
  uk: {
    name: "Ім’я",
    message: "Повідомлення",
    hint: "Максимум 1000 символів.",
    errorPrefix: "Помилка:",
    nameError: "Вкажіть ваше ім’я.",
    messageError: "Напишіть ваше повідомлення.",
  },
} satisfies Record<DemoLocale, Record<string, string>>;

export const localeArgType = {
  name: "locale (мова прикладу)",
  control: { type: "select", labels: { fr: "FR", en: "EN", uk: "UA" } },
  options: ["fr", "en", "uk"],
} as const;
