/**
 * Асиметричний багатошаровий круглий рельєф: три кола різного тону. Лише декор.
 * Розмір і місце задає батьківський елемент через `className`.
 */
export function Relief({ className }: { className: string }) {
  return (
    <div aria-hidden className={`pointer-events-none aspect-square ${className}`}>
      <div className="relative size-full">
        <div className="absolute inset-0 rounded-full bg-linear-to-br from-canvas to-surface/60 shadow-pressed" />
        <div className="absolute bottom-0 left-0 size-4/5 rounded-full bg-linear-to-br from-surface via-surface to-canvas shadow-slab" />
        <div className="absolute top-1/4 left-0 size-1/2 overflow-hidden rounded-full bg-surface shadow-slab">
          <div className="absolute inset-0 light-at-30-10 from-ink-muted/25 to-transparent" />
        </div>
      </div>
    </div>
  );
}
