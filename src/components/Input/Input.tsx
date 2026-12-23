"use client";

import type { ComponentProps } from "react";

import { controlClassName, useControlAttributes } from "../Field/control";

export type InputProps = Omit<ComponentProps<"input">, "className" | "style">;

/** Однорядкове поле. Підпис, підказку й помилку дає `Field`. */
export function Input({ type = "text", ...props }: InputProps) {
  const attributes = useControlAttributes(props);

  return <input {...props} {...attributes} type={type} className={controlClassName} />;
}
