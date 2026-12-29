import { repo } from "../../keystatic.config";

/*
 * Хто може бачити чернетки. Токен — той, що Keystatic поклав у cookie після входу через GitHub.
 * Він використовується лише на сервері: не потрапляє в розмітку, кеш і журнал.
 * Модуль без `next/headers`, бо його читає й `src/proxy.ts`.
 */
export const tokenCookie = "keystatic-gh-access-token";
/** Cookie режиму Draft Mode: її ставить і перевіряє Next.js. */
export const draftModeCookie = "__prerender_bypass";

async function github(path: string, token: string, accept = "application/vnd.github+json") {
  const res = await fetch(`https://api.github.com/repos/${repo}${path}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: accept },
    cache: "no-store",
  });
  return res.ok ? res : null;
}

/** Репозиторій публічний, тому дійсного токена замало: потрібне право запису в репозиторій. */
export async function canPreview(token: string): Promise<boolean> {
  try {
    const res = await github("", token);
    return res ? (await res.json()).permissions?.push === true : false;
  } catch {
    return false;
  }
}

/** Останній коміт `main`: усі дані й картинки одного запиту беруться з одного стану. */
export async function latestCommit(token: string): Promise<string | null> {
  try {
    const res = await github("/commits/main", token, "application/vnd.github.sha");
    return res ? (await res.text()).trim() : null;
  } catch {
    return null;
  }
}
