"use server";

import { Resend } from "resend";

/**
 * Відправлення форми через Resend (docs/homepage.md, 6.4, етап 2). Виконується лише на сервері:
 * ключ і отримувач беруться зі змінних середовища й не потрапляють у браузер.
 * Дані форми не зберігаються й не пишуться в журнал.
 */
export type ContactFieldName = "name" | "email" | "message";

export type ContactError =
  | "nameEmpty"
  | "emailEmpty"
  | "emailInvalid"
  | "messageEmpty"
  | "messageTooLong";

export type ContactState = {
  status: "idle" | "invalid" | "sent" | "failed";
  /** Введене повертається у форму, щоб нічого не загубилося. */
  values: Record<ContactFieldName, string>;
  errors: Partial<Record<ContactFieldName, ContactError>>;
};

const MESSAGE_LIMIT = 1000;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** Тестовий відправник Resend: листи доходять лише на пошту власника акаунта Resend. */
const FROM = "onboarding@resend.dev";
const EMPTY: ContactState["values"] = { name: "", email: "", message: "" };

/** `true` лише коли Resend підтвердив прийняття листа. */
async function deliver({ name, email, message }: ContactState["values"]): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    // лише назви змінних, ніколи не значення
    const missing = [!apiKey && "RESEND_API_KEY", !to && "CONTACT_TO_EMAIL"].filter(Boolean);
    console.error("Contact form: not set:", missing.join(", "));
    return false;
  }

  // тема листа — один рядок
  const sender = name.replace(/\s+/g, " ").trim();
  try {
    const { data, error } = await new Resend(apiKey).emails.send({
      from: FROM,
      to,
      replyTo: email,
      subject: `Заявка з сайту від ${sender}`,
      text: `Ім’я: ${sender}\nEmail: ${email}\n\n${message}`,
    });
    // лише назва помилки: її текст може містити адресу або частину ключа
    if (error) console.error("Contact form: Resend error", error.name);
    return !error && Boolean(data?.id);
  } catch (error) {
    console.error("Contact form: send failed", error instanceof Error ? error.name : "unknown");
    return false;
  }
}

export async function sendContact(_: ContactState, data: FormData): Promise<ContactState> {
  const read = (key: string) => {
    const value = data.get(key);
    // перенос рядка надсилається як два символи, а людина бачить один
    return typeof value === "string" ? value.replace(/\r\n/g, "\n") : "";
  };
  const values = { name: read("name"), email: read("email"), message: read("message") };

  // Honeypot: людина цього поля не бачить. Відповідаємо як на успіх і нічого не надсилаємо.
  if (read("contact_ref")) return { status: "sent", values: EMPTY, errors: {} };

  const errors: ContactState["errors"] = {};
  const email = values.email.trim();
  if (!values.name.trim()) errors.name = "nameEmpty";
  if (!email) errors.email = "emailEmpty";
  else if (!EMAIL.test(email)) errors.email = "emailInvalid";
  if (!values.message.trim()) errors.message = "messageEmpty";
  else if (values.message.length > MESSAGE_LIMIT) errors.message = "messageTooLong";

  if (Object.keys(errors).length) return { status: "invalid", values, errors };

  const sent = await deliver({ name: values.name, email, message: values.message });
  // після успіху форма порожня; після збою введене лишається
  return { status: sent ? "sent" : "failed", values: sent ? EMPTY : values, errors };
}
