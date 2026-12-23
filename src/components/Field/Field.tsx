"use client";

import { createContext, useContext, useId, type ReactNode } from "react";

type FieldContextValue = {
  controlId: string;
  describedBy: string | undefined;
  invalid: boolean;
};

const FieldContext = createContext<FieldContextValue | null>(null);

/** Зв’язок `Input` і `Textarea` з `Field`; поза `Field` повертає `null`. */
export const useField = () => useContext(FieldContext);

/** Помилка завжди йде разом із приставкою для екранного диктора. */
type ErrorProps =
  | { error?: undefined; errorPrefix?: string }
  | { error: string | undefined; errorPrefix: string };

export type FieldProps = {
  /** Підпис поля, уже перекладений. */
  label: string;
  /** Підказка під полем; поки є помилка, замість неї показується помилка. */
  hint?: string;
  /** `id` самого поля, якщо на нього веде посилання (зведення помилок). */
  id?: string;
  /** Один `Input` або `Textarea`. */
  children: ReactNode;
} & ErrorProps;

/**
 * Обгортка поля форми: підпис, поле, підказка або помилка зі значком.
 * Сама проставляє полю `id`, `aria-describedby` і `aria-invalid`.
 */
export function Field({ label, hint, error, errorPrefix, id, children }: FieldProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const messageId = `${controlId}-message`;
  const invalid = Boolean(error);

  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={controlId} className="font-sans text-body text-ink">
        {label}
      </label>
      <FieldContext.Provider
        value={{ controlId, invalid, describedBy: invalid || hint ? messageId : undefined }}
      >
        {children}
      </FieldContext.Provider>
      {invalid ? (
        <p id={messageId} className="flex items-start gap-2 font-sans text-caption text-danger">
          {/* значок: помилку видно не лише за кольором */}
          <svg
            aria-hidden
            viewBox="0 0 16 16"
            className="size-4 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <circle cx="8" cy="8" r="6.5" />
            <path d="M8 4.75v3.75M8 11.25v.01" />
          </svg>
          <span>
            <span className="sr-only">{errorPrefix} </span>
            {error}
          </span>
        </p>
      ) : (
        hint && (
          <p id={messageId} className="font-sans text-caption text-ink-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
