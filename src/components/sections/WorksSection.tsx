import { Button } from "@/components/Button/Button";
import type { Dictionary } from "@/i18n/getDictionary";
import type { Locale } from "@/i18n/locales";
import type { CaseSummary } from "@/works/getCases";

import { WorksGrid } from "./WorksGrid";

/** Проєкти на головній: до трьох опублікованих за `order`. Ширину, поля й відступи задає сторінка. */
export function WorksSection({ locale, text, cases }: { locale: Locale; text: Dictionary; cases: CaseSummary[] }) {
  return (
    <section id="works" aria-labelledby="home-works-title" className="flex flex-col gap-8 lg:gap-grid-xl">
      <h2 id="home-works-title" className="font-display text-display text-ink text-velvet-md">
        {text.nav.work}
      </h2>
      <WorksGrid locale={locale} cases={cases.slice(0, 3)} />
      <div>
        <Button href={`/${locale}/works`} variant="secondary">
          {text.works.all}
        </Button>
      </div>
    </section>
  );
}
