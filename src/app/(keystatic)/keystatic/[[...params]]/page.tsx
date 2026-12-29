import { notFound } from "next/navigation";

/** Сторінки адмінки малює `KeystaticApp` у layout; цей файл лише відкриває адреси `/keystatic/…`. */
export default function Page() {
  // Локальний режим пише у файли проєкту, тому на опублікованому сайті адмінки немає.
  if (process.env.NODE_ENV !== "development") notFound();

  return null;
}
