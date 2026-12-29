/** Розмітка з файлів перекладів: `**слово**` — акцент, перенос рядка — `\n`. */
export function RichText({
  text,
  accentClassName,
  accentAs: Accent = "strong",
}: {
  text: string;
  accentClassName?: string;
  /** `span` — акцент лише кольором, без жирного. */
  accentAs?: "strong" | "span";
}) {
  return text.split("\n").map((line, lineIndex) => (
    <span key={lineIndex} className="block">
      {line.split("**").map((part, partIndex) =>
        partIndex % 2 === 1 ? (
          <Accent key={partIndex} className={accentClassName}>
            {part}
          </Accent>
        ) : (
          part
        ),
      )}
    </span>
  ));
}
