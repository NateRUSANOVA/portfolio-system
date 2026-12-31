"use client";

import { useState, useSyncExternalStore } from "react";

import type { Dictionary } from "@/i18n/getDictionary";

const subscribe = () => () => {};

/**
 * Кнопка копіювання адреси з повідомленням про результат. Без JavaScript кнопка не показується:
 * адреса лишається текстом і посиланням `mailto:`.
 */
export function CopyEmail({
  email,
  text,
}: {
  email: string;
  text: Dictionary["contactPage"]["direct"];
}) {
  const inBrowser = useSyncExternalStore(subscribe, () => true, () => false);
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  if (!inBrowser) return null;

  const copy = async () => {
    setStatus("idle");
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <div className="flex flex-col items-start">
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-tap cursor-pointer items-center gap-2 rounded-control font-sans text-caption text-ink-muted underline-offset-4 transition duration-quiet ease-quiet hover:text-ink hover:underline outline-accent focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:active:translate-y-px motion-reduce:transition-none"
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden
          focusable="false"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4"
        >
          <rect x="8.5" y="8.5" width="12" height="12" rx="2" />
          <path d="M15.5 8.5v-3a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3" />
        </svg>
        {text.copy}
      </button>
      <p role="status" className="font-sans text-caption text-ink-muted">
        {status === "copied" && text.copied}
        {status === "failed" && text.copyFailed}
      </p>
    </div>
  );
}
