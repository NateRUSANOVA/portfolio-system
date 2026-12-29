import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";

import { defaultLocale, isLocale, localeCookie } from "@/i18n/locales";
import { canPreview, tokenCookie } from "@/works/previewAccess";

import keystaticConfig from "../../../../../keystatic.config";

/** Посилання «Preview» з адмінки: перевіряє доступ, вмикає Draft Mode і відкриває кейс. */
export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  // лише формат slug: адреса переходу не може вести за межі сайту
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) return new Response("Not found", { status: 404 });

  const store = await cookies();
  if (keystaticConfig.storage.kind !== "local") {
    const token = store.get(tokenCookie)?.value;
    // немає входу або він застарів: спершу адмінка, потім «Preview» ще раз
    if (!token || !(await canPreview(token))) redirect("/keystatic");
  }

  (await draftMode()).enable();

  const saved = store.get(localeCookie)?.value;
  redirect(`/${isLocale(saved) ? saved : defaultLocale}/works/${slug}`);
}
