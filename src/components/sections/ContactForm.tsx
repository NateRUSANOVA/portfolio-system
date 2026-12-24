"use client";

import { useActionState, useEffect, useRef, type MouseEvent } from "react";

import { Button } from "@/components/Button/Button";
import { Field } from "@/components/Field/Field";
import { Input } from "@/components/Input/Input";
import { Textarea } from "@/components/Textarea/Textarea";
import type { Dictionary } from "@/i18n/getDictionary";

import { sendContact, type ContactFieldName, type ContactState } from "./contactAction";
import { contactDetails } from "./contactDetails";

const initialState: ContactState = {
  status: "idle",
  values: { name: "", email: "", message: "" },
  errors: {},
};

const fieldNames: ContactFieldName[] = ["name", "email", "message"];
const fieldId = (name: ContactFieldName) => `contact-${name}`;

/** Браузер лише прокручує до поля; фокус переносимо самі. */
function focusField(event: MouseEvent, name: ContactFieldName) {
  event.preventDefault();
  document.getElementById(fieldId(name))?.focus();
}

/**
 * Коли запит не дійшов або відповідь загубилася (мережа, збій сервера), серверна дія кидає помилку.
 * Без перехоплення React замінив би сторінку екраном помилки й стер би введене.
 * Успіх тут не показуємо: підтвердження немає.
 */
async function sendSafely(previous: ContactState, data: FormData): Promise<ContactState> {
  try {
    return await sendContact(previous, data);
  } catch {
    const read = (name: ContactFieldName) => String(data.get(name) ?? "");
    return {
      status: "failed",
      values: { name: read("name"), email: read("email"), message: read("message") },
      errors: {},
    };
  }
}

// Під час серверного рендеру — сама серверна дія: так форма працює й без JavaScript.
const submitContact = typeof window === "undefined" ? sendContact : sendSafely;

export function ContactForm({ text }: { text: Dictionary["contact"] }) {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const summaryRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);

  // Кожна відповідь сервера — новий обʼєкт, тому фокус повертається й після повторної спроби.
  useEffect(() => {
    if (state.status === "invalid") summaryRef.current?.focus();
    if (state.status === "sent" || state.status === "failed") statusRef.current?.focus();
  }, [state]);

  const errorText = (name: ContactFieldName) => {
    const error = state.errors[name];
    return error ? text.errors[error] : undefined;
  };

  const common = (name: ContactFieldName) => ({
    name,
    // React скидає форму після відправлення: defaultValue повертає введене.
    defaultValue: state.values[name],
    readOnly: pending,
    "aria-required": true,
  });

  return (
    <div className="flex max-w-text flex-col gap-6">
      {state.status === "invalid" && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          aria-labelledby="contact-errors-title"
          role="group"
          className="flex flex-col gap-2 rounded-card border border-danger bg-surface p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <h3 id="contact-errors-title" className="font-sans text-lead text-ink">
            {text.errorsTitle}
          </h3>
          <ul className="flex flex-col">
            {fieldNames.map(
              (name) =>
                state.errors[name] && (
                  <li key={name}>
                    <a
                      href={`#${fieldId(name)}`}
                      onClick={(event) => focusField(event, name)}
                      className="inline-flex min-h-tap items-center font-sans text-body text-danger underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      {errorText(name)}
                    </a>
                  </li>
                ),
            )}
          </ul>
        </div>
      )}

      <form action={formAction} noValidate className="relative flex flex-col items-start gap-6">
        <p className="font-sans text-caption text-ink-muted">{text.required}</p>

        <Field
          id={fieldId("name")}
          label={text.fields.name}
          error={errorText("name")}
          errorPrefix={text.errorPrefix}
        >
          <Input {...common("name")} autoComplete="name" />
        </Field>
        <Field
          id={fieldId("email")}
          label={text.fields.email}
          error={errorText("email")}
          errorPrefix={text.errorPrefix}
        >
          <Input {...common("email")} type="email" autoComplete="email" />
        </Field>
        <Field
          id={fieldId("message")}
          label={text.fields.message}
          hint={text.hint}
          error={errorText("message")}
          errorPrefix={text.errorPrefix}
        >
          <Textarea {...common("message")} />
        </Field>

        {/* honeypot: прихований від очей, клавіатури та екранного диктора */}
        <div aria-hidden className="sr-only">
          <label htmlFor="contact-ref">{text.honeypot}</label>
          <input id="contact-ref" name="contact_ref" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <Button type="submit" disabled={pending} disabledReason="">
          {pending ? text.sending : text.submit}
        </Button>
      </form>

      <div aria-live="polite">
        {(state.status === "sent" || state.status === "failed") && !pending && (
          <div
            ref={statusRef}
            tabIndex={-1}
            className={`flex flex-col gap-2 rounded-card bg-surface p-6 shadow-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent${state.status === "failed" ? " border border-danger" : ""}`}
          >
            <p className="font-sans text-body text-ink">
              {state.status === "sent" ? text.success : text.failure}
            </p>
            {state.status === "failed" && contactDetails.email && (
              <a
                href={`mailto:${contactDetails.email}`}
                className="inline-flex min-h-tap items-center self-start font-sans text-body text-ink underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {contactDetails.email}
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
