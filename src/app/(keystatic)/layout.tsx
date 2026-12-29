import type { Metadata } from "next";

import { KeystaticApp } from "./keystatic/KeystaticApp";

export const metadata: Metadata = { title: "Keystatic", robots: { index: false, follow: false } };

/*
 * Окремий кореневий layout адмінки: без шапки, футера, шрифтів і стилів портфоліо.
 * Keystatic займає весь екран і сам малює сторінки за URL.
 */
export default function KeystaticLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <KeystaticApp />
        {children}
      </body>
    </html>
  );
}
