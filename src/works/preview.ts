import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import { cookies, draftMode } from "next/headers";
import { cache } from "react";

import keystaticConfig, { repo } from "../../keystatic.config";
import { canPreview, latestCommit, tokenCookie } from "./previewAccess";

type LocalReader = ReturnType<
  typeof createReader<NonNullable<typeof keystaticConfig.collections>, NonNullable<typeof keystaticConfig.singletons>>
>;

export type Preview = {
  /** Локальний і GitHub-читач мають однакові колекції. */
  reader: Pick<LocalReader, "collections">;
  /** Картинки, яких ще немає в деплої, показуються прямо з GitHub. */
  imageUrl: (path: string) => string;
};

/**
 * Джерело даних для Preview: `null` — звичайний відвідувач, лише опубліковане.
 * `cache` з React діє в межах одного запиту, між відвідувачами нічого не зберігається.
 */
export const getPreview = cache(async (): Promise<Preview | null> => {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;

  // локальний режим (лише `next dev`): файли проєкту вже актуальні
  if (keystaticConfig.storage.kind === "local") {
    return { reader: createReader(process.cwd(), keystaticConfig), imageUrl: (path) => path };
  }

  const token = (await cookies()).get(tokenCookie)?.value;
  if (!token || !(await canPreview(token))) return null;
  const ref = await latestCommit(token);
  if (!ref) return null;

  return {
    reader: createGitHubReader(keystaticConfig, { repo, ref, token }),
    imageUrl: (path) => `https://raw.githubusercontent.com/${repo}/${ref}/public${encodeURI(path)}`,
  };
});
