import type { Dictionary } from "@/i18n/getDictionary";

import { IceGlassCta } from "../../_first-screen/IceGlassCta";
import { Relief } from "./Relief";

/** Заклик написати: веде на сторінку «Контакти». */
export function Write({ href, text }: { href: string; text: Dictionary["aboutPage"]["write"] }) {
  return (
    <section id="write" aria-labelledby="write-title" className="relative isolate flex flex-col items-center gap-8 py-section-sm text-center">
      <div data-reveal className="absolute bottom-0 left-0 -z-10 w-1/3 md:w-1/4">
        <Relief className="w-full" />
      </div>
      <h2 id="write-title" className="font-display text-display text-ink text-velvet-md">
        {text.title}
      </h2>
      <IceGlassCta href={href}>{text.cta}</IceGlassCta>
    </section>
  );
}
