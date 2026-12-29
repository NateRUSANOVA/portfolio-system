import { QuickContacts, type QuickContactId } from "@/components/QuickContacts/QuickContacts";
import { contactDetails } from "@/components/sections/contactDetails";
import type { Dictionary } from "@/i18n/getDictionary";

/** Швидкі контакти ведуть прямо до листа чи чату; без даних значок не показується. */
const links: ReadonlyArray<{ id: QuickContactId; href: string }> = [
  { id: "email" as const, href: contactDetails.email && `mailto:${contactDetails.email}` },
  { id: "whatsapp" as const, href: contactDetails.whatsapp && `https://wa.me/${contactDetails.whatsapp}` },
].filter((item) => item.href);

export const hasContacts = links.length > 0;

/** Швидкі контакти зі справжніми даними: у шапці (від `md`) та внизу першого екрана (до `md`). */
export function SiteContacts({ text, compact }: { text: Dictionary; compact?: boolean }) {
  return (
    <QuickContacts
      compact={compact}
      label={text.aria.contacts}
      items={links.map(({ id, href }) => ({ id, href, ...text.contacts[id] }))}
    />
  );
}
