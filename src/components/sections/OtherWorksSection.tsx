import type { Dictionary } from "@/i18n/getDictionary";
import type { Locale } from "@/i18n/locales";
import type { CaseSummary } from "@/works/getCases";

import { WorksGrid } from "./WorksGrid";

type Props = { locale: Locale; text: Dictionary["works"]; cases: CaseSummary[]; current: string };

/** «Інші проєкти» під кейсом: до двох, починаючи з наступного за `order`, по колу. */
export function OtherWorksSection({ locale, text, cases, current }: Props) {
  const index = cases.findIndex((item) => item.slug === current);
  const others = [...cases.slice(index + 1), ...cases.slice(0, Math.max(index, 0))].slice(0, 2);
  if (!others.length) return null;

  return (
    <section aria-labelledby="other-works-title" className="flex flex-col gap-8">
      <h2 id="other-works-title" className="font-display text-heading text-ink text-velvet-sm">
        {text.other}
      </h2>
      <WorksGrid locale={locale} cases={others} />
    </section>
  );
}
