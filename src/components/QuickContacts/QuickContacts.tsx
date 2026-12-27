import type { ReactNode } from "react";

export type QuickContactId = "email" | "whatsapp";

export type QuickContact = {
  /** Визначає значок. */
  id: QuickContactId;
  /** `mailto:`, адреса чату або тимчасовий якір, поки контактних даних немає. */
  href: string;
  /** Видимий підпис, уже перекладений. */
  label: string;
  /** Підказка з поясненням дії, уже перекладена. */
  title: string;
};

export type QuickContactsProps = {
  items: QuickContact[];
  /** Назва списку для екранного диктора, уже перекладена. */
  label: string;
  /** Менший значок (24 px замість 32) для щільного ряду, як у шапці сайту. */
  compact?: boolean;
};

/** Тонкі контурні значки; колір беруть від тексту. Ті самі значки на сторінці «Контакти». */
export const contactIcons: Record<QuickContactId, ReactNode> = {
  email: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="m3 7.5 9 6.5 9-6.5" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2.5 21.5Z" />
      <g transform="translate(6.9 6.8) scale(0.44)">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </g>
    </>
  ),
};

const link = [
  "group flex min-h-tap min-w-tap flex-col items-center gap-2 rounded-control p-2",
  "transition duration-quiet ease-quiet motion-reduce:transition-none",
  "hover:bg-surface-hover hover:shadow-glow active:shadow-pressed",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
].join(" ");

/** Швидкі контакти: значок із підписом, прямий перехід до листа чи чату. */
export function QuickContacts({ items, label, compact = false }: QuickContactsProps) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-4">
      {items.map((item) => (
        <li key={item.id}>
          <a href={item.href} title={item.title} className={link}>
            <svg
              viewBox="0 0 24 24"
              aria-hidden
              focusable="false"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`${compact ? "size-6" : "size-8"} text-accent`}
            >
              {contactIcons[item.id]}
            </svg>
            <span className="font-sans text-caption text-ink-muted group-hover:text-ink group-hover:underline group-focus-visible:text-ink group-focus-visible:underline">
              {item.label}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
