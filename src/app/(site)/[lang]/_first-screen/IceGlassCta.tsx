import Link from "next/link";

/**
 * Головний заклик першого екрана — «Ice Glass»: прозора блакитна крижана плитка з м’якими кутами.
 * Лише наявні токени (`accent`, `ink`, `blur-glass`, тіні); це частина композиції першого екрана,
 * а не зміна `Button`. Товщину дають світла верхня й ліва грані та темніший нижній край,
 * заломлення — два нерівні відблиски; без суцільної обводки.
 */
export function IceGlassCta({ href, children }: { href: string; children: string }) {
  // інша сторінка — без перезавантаження (тоді працює перехід); якір — звичайне посилання
  const Anchor = href.startsWith("/") ? Link : "a";

  return (
    <Anchor
      href={href}
      className="group relative isolate inline-flex min-h-tap rounded-control font-sans text-button text-ink shadow-raised backdrop-blur-glass transition duration-quiet ease-quiet hover:shadow-glow outline-accent focus-visible:outline-2 focus-visible:outline-offset-4 motion-safe:active:translate-y-px active:shadow-pressed motion-reduce:transition-none"
    >
      {/* тіло скла: напівпрозорий блакитний, світліший зверху-ліворуч */}
      <span
        aria-hidden
        className="absolute inset-0 -z-10 rounded-control bg-linear-to-br from-accent/45 via-accent/25 to-accent/35 transition duration-quiet ease-quiet group-hover:from-accent/55 group-hover:via-accent/42 group-hover:to-accent/55 motion-reduce:transition-none"
      />
      {/* нерівні відблиски: яскравий у верхньому лівому куті, слабший унизу праворуч */}
      <span
        aria-hidden
        className="absolute inset-0 -z-10 rounded-control light-at-15-0 from-ink/12 via-transparent to-transparent"
      />
      <span
        aria-hidden
        className="absolute inset-0 -z-10 rounded-control light-at-90-110 from-accent/35 via-transparent to-transparent"
      />
      {/* грані: світло проходить крізь скло, згасаючи до країв */}
      <span
        aria-hidden
        className="absolute inset-x-3 top-0 h-px bg-linear-to-r from-transparent via-ink/60 to-transparent transition duration-quiet ease-quiet group-hover:via-ink/90 motion-reduce:transition-none"
      />
      <span
        aria-hidden
        className="absolute inset-y-2 left-0 w-px bg-linear-to-b from-ink/35 to-transparent"
      />
      <span
        aria-hidden
        className="absolute inset-x-6 bottom-0 h-px bg-linear-to-r from-transparent via-accent/40 to-transparent transition duration-quiet ease-quiet group-hover:via-accent/80 motion-reduce:transition-none"
      />
      <span className="relative px-8 py-3">{children}</span>
    </Anchor>
  );
}
