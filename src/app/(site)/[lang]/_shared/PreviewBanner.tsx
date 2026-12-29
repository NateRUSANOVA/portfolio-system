import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

import { Button } from "@/components/Button/Button";
import type { Dictionary } from "@/i18n/getDictionary";
import type { Locale } from "@/i18n/locales";

/** Повідомлення про Preview з виходом. Звичайний відвідувач його не бачить. */
export async function PreviewBanner({ locale, text }: { locale: Locale; text: Dictionary["preview"] }) {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;

  async function exit() {
    "use server";
    (await draftMode()).disable();
    // не назад на чернетку: після виходу її адреса віддає 404
    redirect(`/${locale}/works`);
  }

  return (
    <aside className="flex flex-wrap items-center justify-center gap-4 border-b border-line bg-surface px-gutter-sm py-3 md:px-gutter-md lg:px-gutter-lg">
      <p role="status" className="font-sans text-body text-ink">
        {text.notice}
      </p>
      <form action={exit}>
        <Button type="submit" variant="secondary">
          {text.exit}
        </Button>
      </form>
    </aside>
  );
}
