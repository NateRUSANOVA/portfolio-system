import { NextResponse, type NextRequest } from "next/server";

import { defaultLocale, isLocale, localeCookie, type Locale } from "@/i18n/locales";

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

/** `/` → запамʼятана мова → мова браузера → мова за замовчуванням. */
export function proxy(request: NextRequest) {
  const saved = request.cookies.get(localeCookie)?.value;
  const locale = isLocale(saved)
    ? saved
    : (fromBrowser(request.headers.get("accept-language")) ?? defaultLocale);

  return NextResponse.redirect(new URL(`/${locale}`, request.url));
}

export const config = { matcher: "/" };
