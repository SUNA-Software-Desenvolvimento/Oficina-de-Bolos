/**
 * Faixa de chocolate escorrendo — elemento decorativo próprio da marca.
 * Desenhada em SVG (leve, nítida em qualquer tela). O corte "slice" mantém o
 * formato das gotas em telas estreitas em vez de esticá-las.
 */
interface DripSpec {
  x: number
  w: number
  len: number
}

const DRIPS: DripSpec[] = [
  { x: 70, w: 26, len: 58 },
  { x: 190, w: 34, len: 112 },
  { x: 300, w: 22, len: 46 },
  { x: 430, w: 30, len: 84 },
  { x: 590, w: 38, len: 138 },
  { x: 720, w: 24, len: 52 },
  { x: 850, w: 32, len: 96 },
  { x: 980, w: 22, len: 40 },
  { x: 1100, w: 36, len: 124 },
  { x: 1240, w: 26, len: 64 },
  { x: 1360, w: 30, len: 88 },
]

const BASE = 34
const WIDTH = 1440

function buildPath(drips: DripSpec[]) {
  let d = `M0,0 L0,${BASE}`
  let cursor = 0
  for (const { x, w, len } of drips) {
    const l = x - w / 2
    const r = x + w / 2
    const s = 12
    // borda ondulada entre as gotas
    const mid = (cursor + l - s) / 2
    d += ` Q${mid},${BASE + 7} ${l - s},${BASE}`
    d += ` Q${l},${BASE} ${l},${BASE + s}`
    d += ` L${l},${BASE + len}`
    d += ` A${w / 2},${w / 2} 0 0 0 ${r},${BASE + len}`
    d += ` L${r},${BASE + s}`
    d += ` Q${r},${BASE} ${r + s},${BASE}`
    cursor = r + s
  }
  d += ` Q${(cursor + WIDTH) / 2},${BASE + 7} ${WIDTH},${BASE} L${WIDTH},0 Z`
  return d
}

export function Drip({
  color = '#3A2213',
  className = '',
  flip = false,
  shine = true,
}: {
  color?: string
  className?: string
  flip?: boolean
  shine?: boolean
}) {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} 190`}
      preserveAspectRatio="xMidYMin slice"
      aria-hidden
      className={`pointer-events-none block w-full ${className}`}
      style={flip ? { transform: 'scaleY(-1)' } : undefined}
    >
      <path d={buildPath(DRIPS)} fill={color} />
      {shine &&
        DRIPS.filter((dr) => dr.len > 60).map((dr) => (
          <rect
            key={dr.x}
            x={dr.x - dr.w / 2 + 6}
            y={BASE + 16}
            width={5}
            height={dr.len - 22}
            rx={2.5}
            fill="#FFFBF6"
            opacity={0.18}
          />
        ))}
    </svg>
  )
}
