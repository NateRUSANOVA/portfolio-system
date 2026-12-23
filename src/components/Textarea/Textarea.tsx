"use client";

import type { ComponentProps } from "react";

import { controlClassName, useControlAttributes } from "../Field/control";

export type TextareaProps = Omit<ComponentProps<"textarea">, "className" | "style">;

/** Багаторядкове поле; висоту можна тягнути. Підпис, підказку й помилку дає `Field`. */
export function Textarea({ rows = 5, ...props }: TextareaProps) {
  const attributes = useControlAttributes(props);

  return (
    <textarea {...props} {...attributes} rows={rows} className={`${controlClassName} resize-y`} />
  );
}
