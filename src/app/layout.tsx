import type { Metadata } from "next";
import { fontVariableClasses } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nataliia — UX/UI & Visual Communication Designer",
  description:
    "UX/UI & Visual Communication Designer. Bringing beauty and purpose together through simplicity.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariableClasses.join(" ")}>
      <body>{children}</body>
    </html>
  );
}
