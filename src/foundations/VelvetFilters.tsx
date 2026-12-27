/**
 * «Soft Velvet Embossing» (Velvet Typography): SVG-фільтри опуклих заголовків, погоджено 26.12.2026.
 * Підключати один раз на сторінку з класами `text-velvet-*`. Застосовано на головній (заголовки секцій), «Про мене» та «Контакти».
 * Заголовок лишається звичайним HTML-текстом. Об’єм — одна округла поверхня без бічних граней:
 * розсіяне світло зверху-ліворуч, ворс і м’яка контактна тінь; силует обрізаний по літерах.
 * Значення в пікселях, тому для кожного розміру тексту свій варіант (класи `text-velvet-*`).
 */
const sizes = {
  sm: { blur: 0.85, depth: 2.8, soft: 0.25, grain: 0.18, dx: 1.2, dy: 2, shadow: 1 },
  md: { blur: 1.3, depth: 4.2, soft: 0.35, grain: 0.24, dx: 2, dy: 3, shadow: 1.5 },
  lg: { blur: 2.2, depth: 7, soft: 0.6, grain: 0.3, dx: 3, dy: 5, shadow: 2.5 },
};

/** `light` — молочні літери на графіті; `pearl` — темні літери на перламутровій поверхні. */
const tones = {
  // світло множиться на колір літери: краї з тіньового боку м’яко темніють
  light: { lighting: 1.14, k1: 0.72, k2: 0, k3: 0.34, k4: 0, shadowOpacity: 0.7 },
  // темний колір множенням не округлити, тому світло додається на освітлених краях
  pearl: { lighting: 0.75, k1: 0, k2: 0.9, k3: 1, k4: -0.55, shadowOpacity: 0.3 },
};

const variants = [
  ["light", "sm"],
  ["light", "md"],
  ["light", "lg"],
  ["pearl", "md"],
  ["pearl", "lg"],
] as const;

export function VelvetFilters() {
  return (
    <svg aria-hidden focusable="false" className="absolute size-0">
      {variants.map(([toneName, sizeName]) => {
        const tone = tones[toneName];
        const size = sizes[sizeName];
        return (
          <filter key={`${toneName}-${sizeName}`} id={`velvet-${toneName}-${sizeName}`} x="-10%" y="-20%" width="120%" height="150%" colorInterpolationFilters="sRGB">
            {/* округлий рельєф: розмитий силует як карта висот */}
            <feGaussianBlur in="SourceAlpha" stdDeviation={size.blur} result="height" />
            <feDiffuseLighting in="height" surfaceScale={size.depth} diffuseConstant={tone.lighting} style={{ lightingColor: "var(--color-ink)" }} result="light">
              <feDistantLight azimuth="225" elevation="55" />
            </feDiffuseLighting>
            <feGaussianBlur in="light" stdDeviation={size.soft} result="soft" />
            <feComposite in="soft" in2="SourceGraphic" operator="arithmetic" k1={tone.k1} k2={tone.k2} k3={tone.k3} k4={tone.k4} result="shaded" />

            {/* оксамитова мікротекстура */}
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" result="noise" />
            <feColorMatrix in="noise" type="matrix" values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1" result="grain" />
            <feComposite in="shaded" in2="grain" operator="arithmetic" k1="0" k2="1" k3={size.grain} k4={-size.grain / 2} result="velvet" />
            <feComposite in="velvet" in2="SourceAlpha" operator="in" result="face" />

            {/* контактна тінь: зміщена вниз і праворуч, тому ореолу навколо літер немає */}
            <feOffset in="SourceAlpha" dx={size.dx} dy={size.dy} />
            <feGaussianBlur stdDeviation={size.shadow} />
            <feComponentTransfer result="shadow">
              <feFuncA type="linear" slope={tone.shadowOpacity} />
            </feComponentTransfer>

            <feMerge>
              <feMergeNode in="shadow" />
              <feMergeNode in="face" />
            </feMerge>
          </filter>
        );
      })}
    </svg>
  );
}
