"use server";

/**
 * Заглушка форми (docs/homepage.md, 6.4, етап 1): перевіряє дані на сервері й нічого не надсилає.
 * Дані не зберігаються й не пишуться в журнал. Відправлення — лише з Resend (етап 2).
 */

export type ContactFieldName = "name" | "email" | "message";

export type ContactError =
  | "nameEmpty"
  | "emailEmpty"
  | "emailInvalid"
  | "messageEmpty"
  | "messageTooLong";

export type ContactState = {
  status: "idle" | "invalid" | "test";
  /** Введене повертається у форму, щоб нічого не загубилося. */
  values: Record<ContactFieldName, string>;
  errors: Partial<Record<ContactFieldName, ContactError>>;
};

const MESSAGE_LIMIT = 1000;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendContact(_: ContactState, data: FormData): Promise<ContactState> {
  const read = (key: string) => {
    const value = data.get(key);
    // перенос рядка надсилається як два символи, а людина бачить один
    return typeof value === "string" ? value.replace(/\r\n/g, "\n") : "";
  };
  const values = { name: read("name"), email: read("email"), message: read("message") };

  // Honeypot: людина цього поля не бачить. Відповідаємо як на звичайну заявку.
  if (read("contact_ref")) return { status: "test", values, errors: {} };

  const errors: ContactState["errors"] = {};
  const email = values.email.trim();
  if (!values.name.trim()) errors.name = "nameEmpty";
  if (!email) errors.email = "emailEmpty";
  else if (!EMAIL.test(email)) errors.email = "emailInvalid";
  if (!values.message.trim()) errors.message = "messageEmpty";
  else if (values.message.length > MESSAGE_LIMIT) errors.message = "messageTooLong";

  return { status: Object.keys(errors).length ? "invalid" : "test", values, errors };
}
