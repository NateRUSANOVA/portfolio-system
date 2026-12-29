import { createReader } from "@keystatic/core/reader";
import { NextResponse, type NextRequest } from "next/server";

import { defaultLocale, isLocale, localeCookie, type Locale } from "@/i18n/locales";

import { canPreview, draftModeCookie, tokenCookie } from "@/works/previewAccess";

import keystaticConfig from "../keystatic.config";

const reader = createReader(process.cwd(), keystaticConfig);

/** Мова браузера: перша з підтримуваних у порядку переваги відвідувача. */
function fromBrowser(header: string | null): Locale | undefined {
  return (header ?? "")
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((param) => param.trim().startsWith("q="));
      return { code: tag.toLowerCase().split("-")[0], weight: q ? Number(q.split("=")[1]) : 1 };
    })
    .filter((entry) => entry.weight > 0)
    .sort((a, b) => b.weight - a.weight)
    .map((entry) => entry.code)
    .find(isLocale);
}

/**
 * Кейса немає або це чернетка. Якщо кейси прочитати не вдалося, повертає `false`:
 * тоді рішення лишається за самою сторінкою (вона теж не показує чернетки).
 */
async function isHiddenCase(slug: string): Promise<boolean> {
  try {
    const slugs = await reader.collections.work.list();
    if (!slugs.length) return false;
    if (!slugs.includes(slug)) return true;
    return (await reader.collections.work.read(slug))?.draft === true;
  } catch {
    return false;
  }
}

/**
 * Запит із Preview: є cookie Draft Mode, а в GitHub-режимі ще й вхід із правом запису.
 * Саму cookie Draft Mode перевіряє Next.js: без дійсної сторінка чернетку не читає.
 */
async function isPreview(request: NextRequest): Promise<boolean> {
  if (!request.cookies.has(draftModeCookie)) return false;
  if (keystaticConfig.storage.kind === "local") return true;
  const token = request.cookies.get(tokenCookie)?.value;
  return token ? canPreview(token) : false;
}

/**
 * `/` → запамʼятана мова → мова браузера → мова за замовчуванням.
 * `/{lang}/works/{slug}` → чернетки та невідомі адреси отримують справжній код 404: сама сторінка
 * з Cache Components уже почала б відповідь із кодом 200.
 */
export async function proxy(request: NextRequest) {
  const [, , , slug] = request.nextUrl.pathname.split("/");
  if (slug) {
    const hidden = (await isHiddenCase(slug)) && !(await isPreview(request));
    return hidden ? NextResponse.rewrite(new URL("/_not-found", request.url)) : NextResponse.next();
  }

  const saved = request.cookies.get(localeCookie)?.value;
  const locale = isLocale(saved)
    ? saved
    : (fromBrowser(request.headers.get("accept-language")) ?? defaultLocale);

  return NextResponse.redirect(new URL(`/${locale}`, request.url));
}

export const config = { matcher: ["/", "/:lang(fr|en|uk)/works/:slug"] };
