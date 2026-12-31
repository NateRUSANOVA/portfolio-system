import { useField } from "./Field";

/** Спільний вигляд `Input` і `Textarea`. Межа `ink-muted` (не `line`): контраст не менше 3:1. */
export const controlClassName = [
  "w-full min-h-tap rounded-control border border-ink-muted bg-surface px-4 py-3",
  "font-sans text-body text-ink placeholder:text-ink-muted",
  "transition duration-quiet ease-quiet motion-reduce:transition-none",
  "enabled:hover:border-ink enabled:hover:bg-surface-hover",
  "enabled:active:border-accent enabled:active:bg-surface",
  "outline-accent focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2",
  // помилка: колір і товща лінія; текст зі значком показує Field
  "aria-invalid:border-2 aria-invalid:border-danger aria-invalid:enabled:hover:border-danger",
  "disabled:cursor-not-allowed disabled:border-dashed disabled:bg-transparent disabled:text-ink-muted",
].join(" ");

type ControlAttributes = {
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
};

/** Додає до атрибутів поля те, що знає `Field`, не стираючи переданого ззовні. */
export function useControlAttributes(props: ControlAttributes) {
  const field = useField();

  return {
    id: field?.controlId ?? props.id,
    "aria-describedby":
      [props["aria-describedby"], field?.describedBy].filter(Boolean).join(" ") || undefined,
    "aria-invalid": field?.invalid || props["aria-invalid"] || undefined,
  };
}
