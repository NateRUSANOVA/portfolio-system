import type { Dictionary } from "@/i18n/getDictionary";

import { contactDetails } from "./contactDetails";

/** Тихі посилання під формою: E-mail і WhatsApp (письмове спілкування). Головна дія секції — форма. */
export function DirectContacts({ text }: { text: Dictionary }) {
  const { email, whatsapp } = contactDetails;
  const links = [
    { href: email && `mailto:${email}`, label: text.contact.fields.email },
    { href: whatsapp && `https://wa.me/${whatsapp}`, label: text.contacts.whatsapp.label },
  ].filter((link) => link.href);

  if (links.length === 0) return null;

  return (
    <ul aria-label={text.aria.contacts} className="flex flex-wrap gap-x-6 gap-y-2">
      {links.map(({ href, label }) => (
        <li key={href}>
          <a
            href={href}
            className="inline-flex min-h-tap min-w-tap items-center font-sans text-caption text-ink-muted underline underline-offset-4 transition duration-quiet ease-quiet hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
