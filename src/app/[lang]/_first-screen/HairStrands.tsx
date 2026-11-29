/**
 * Тонкі штрихи вздовж справжніх пасом волосся, перенесені з попереднього сайту.
 * Координати — у просторі портрета 520×852 (ті самі пропорції, що у файлу зображення),
 * тому `slice` обрізає штрихи точно так само, як `object-cover` обрізає фото.
 */

type Point = [number, number];

type Strand = {
  id: string;
  points: Point[];
  /** найбільша товщина в одиницях портрета */
  width: number;
  /** де вздовж штриха найтовще місце (0–1; менше 1 зсуває його далі) */
  peak: number;
  tone: "light" | "shadow";
};

const tones = {
  light: { color: "var(--color-ink)", opacity: "var(--opacity-strand)" },
  shadow: { color: "var(--color-canvas)", opacity: "var(--opacity-strand-shadow)" },
};

const strands: Strand[] = [
  {
    id: "fringe",
    width: 2.2,
    peak: 0.9,
    tone: "shadow",
    points: [
      [368, 212], [378, 225], [387, 238], [398, 250], [409, 261], [421, 272], [431, 285],
    ],
  },
  {
    id: "side",
    width: 3.5,
    peak: 1.1,
    tone: "shadow",
    points: [
      [158, 185], [150, 196], [145, 209], [141, 222], [139, 236], [137, 250], [136, 264],
      [136, 278], [136, 292],
    ],
  },
  {
    id: "right-long",
    width: 3.8,
    peak: 0.75,
    tone: "light",
    points: [
      [322, 146], [334, 156], [346, 167], [356, 180], [366, 192], [376, 205], [386, 217],
      [397, 229], [407, 241], [417, 253], [428, 266], [438, 278], [447, 291], [457, 304],
      [465, 317], [472, 332], [478, 347],
    ],
  },
  {
    id: "right-short",
    width: 2.8,
    peak: 1.3,
    tone: "light",
    points: [
      [395, 335], [398, 351], [402, 366], [406, 382], [411, 397], [416, 412], [420, 427],
      [423, 443], [424, 459], [424, 475],
    ],
  },
  {
    id: "left-short",
    width: 3.0,
    peak: 1.2,
    tone: "light",
    points: [
      [133, 338], [134, 354], [135, 370], [136, 386], [140, 401], [145, 416], [151, 432],
      [156, 447], [159, 462], [159, 474],
    ],
  },
];

/** Плавна крива (Catmull-Rom) через точки штриха, поділена на `steps` відрізків. */
function sample(points: Point[], steps: number): Point[] {
  const segments = points.length - 1;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const u = (i / steps) * segments;
    const k = Math.min(segments - 1, Math.floor(u));
    const t = u - k;
    const p0 = points[k - 1] ?? points[k];
    const p1 = points[k];
    const p2 = points[k + 1];
    const p3 = points[k + 2] ?? p2;
    const at = (axis: 0 | 1) =>
      0.5 *
      (2 * p1[axis] +
        (-p0[axis] + p2[axis]) * t +
        (2 * p0[axis] - 5 * p1[axis] + 4 * p2[axis] - p3[axis]) * t * t +
        (-p0[axis] + 3 * p1[axis] - 3 * p2[axis] + p3[axis]) * t * t * t);
    return [at(0), at(1)];
  });
}

/** Замкнений контур: тонкий на кінцях, найширший біля `peak`. */
function outline({ points, width, peak }: Strand): string {
  const steps = 100;
  const curve = sample(points, steps);
  const edges = curve.map((point, i) => {
    const a = curve[Math.max(0, i - 1)];
    const b = curve[Math.min(steps, i + 1)];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const length = Math.hypot(dx, dy) || 1;
    const half = (width / 2) * Math.pow(Math.sin(Math.PI * Math.pow(i / steps, peak)), 1.5) || 0;
    const nx = (-dy / length) * half;
    const ny = (dx / length) * half;
    return {
      left: [point[0] + nx, point[1] + ny],
      right: [point[0] - nx, point[1] - ny],
    };
  });
  const path = edges.map((edge) => edge.left).concat(edges.map((edge) => edge.right).reverse());
  return `M${path.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("L")}Z`;
}

export function HairStrands() {
  return (
    <svg
      viewBox="0 0 520 852"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      focusable="false"
      className="absolute inset-0 size-full"
    >
      <defs>
        {strands.map((strand) => {
          const first = strand.points[0];
          const last = strand.points[strand.points.length - 1];
          const { color, opacity } = tones[strand.tone];
          return (
            <linearGradient
              key={strand.id}
              id={`strand-${strand.id}`}
              gradientUnits="userSpaceOnUse"
              x1={first[0]}
              y1={first[1]}
              x2={last[0]}
              y2={last[1]}
            >
              {/* штрих проступає з фото й знову розчиняється */}
              <stop offset="0" style={{ stopColor: color, stopOpacity: 0 }} />
              <stop offset="0.3" style={{ stopColor: color, stopOpacity: opacity }} />
              <stop offset="0.65" style={{ stopColor: color, stopOpacity: opacity }} />
              <stop offset="1" style={{ stopColor: color, stopOpacity: 0 }} />
            </linearGradient>
          );
        })}
      </defs>
      {strands.map((strand) => (
        <path key={strand.id} d={outline(strand)} fill={`url(#strand-${strand.id})`} />
      ))}
    </svg>
  );
}
