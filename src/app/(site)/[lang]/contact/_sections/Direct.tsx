import { contactIcons, type QuickContactId } from "@/components/QuickContacts/QuickContacts";
import { contactDetails } from "@/components/sections/contactDetails";
import type { Dictionary } from "@/i18n/getDictionary";

import { CopyEmail } from "./CopyEmail";

/** Головне посилання каналу: адреса пошти та WhatsApp одного рівня. */
const channelLink =
  "inline-flex min-h-tap min-w-0 items-center rounded-control font-sans text-body wrap-anywhere text-ink underline-offset-4 transition duration-quiet ease-quiet hover:text-accent hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none";

/** Значок каналу в тій самій манері, що й у правій панелі. */
function ChannelIcon({ id }: { id: QuickContactId }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-6 shrink-0 text-accent"
    >
      {contactIcons[id]}
    </svg>
  );
}

/** Прямі контакти: E-mail текстом із копіюванням і WhatsApp для письмового спілкування. */
export function Direct({ text }: { text: Dictionary }) {
  const { email, whatsapp } = contactDetails;
  const page = text.contactPage.direct;
  if (!email && !whatsapp) return null;

  const [user, domain] = email.split("@");

  return (
    <section data-intro="3" id="direct" aria-labelledby="direct-title" className="flex max-w-text flex-col gap-6 lg:gap-12">
      <h2 id="direct-title" className="font-display text-heading text-ink text-velvet-sm">
        {page.title}
      </h2>
      <ul className="flex flex-col">
        {email && (
          <li data-reveal className="flex flex-col pb-6 lg:pb-1">
            <div className="flex items-center gap-6">
              <ChannelIcon id="email" />
              <a href={`mailto:${email}`} className={channelLink}>
                <span>
                  {user}
                  <wbr />@{domain}
                </span>
              </a>
            </div>
            {/* відступ дорівнює значку з проміжком: другий рядок стоїть на осі тексту */}
            <div className="pl-12">
              <CopyEmail email={email} text={page} />
            </div>
          </li>
        )}
        {email && whatsapp && (
          <li aria-hidden className="h-px bg-linear-to-r from-line via-line to-transparent" />
        )}
        {whatsapp && (
          <li data-reveal className="flex flex-col pt-6 lg:pt-2">
            <div className="flex items-center gap-6">
              <ChannelIcon id="whatsapp" />
              <a href={`https://wa.me/${whatsapp}`} aria-describedby="whatsapp-note" className={channelLink}>
                {text.contacts.whatsapp.title}
              </a>
            </div>
            <p id="whatsapp-note" className="pl-12 font-sans text-caption text-ink-muted">
              {page.whatsappNote}
            </p>
          </li>
        )}
      </ul>
    </section>
  );
}
