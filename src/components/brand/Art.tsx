import { useId } from 'react'
import type { ArtKind } from '../../data/types'

/**
 * Ilustrações provisórias de produto, no mesmo traço chapado da logo.
 * Servem até a Oficina enviar fotos reais: quando um produto tiver `image`,
 * o componente <ProductVisual> usa a foto no lugar.
 */

const C = {
  choc: '#5A3319',
  chocDeep: '#3A2213',
  chocLight: '#8A5A33',
  cream: '#FFF4E4',
  creamShade: '#EBD8BD',
  vanilla: '#F2D59E',
  vanillaShade: '#DDB774',
  cherry: '#E2502A',
  cherryDeep: '#B83D17',
  caramel: '#D39A5B',
  fried: '#D98E3A',
  friedDeep: '#B5692A',
  plate: '#FFFBF6',
  plateEdge: '#E9D7C1',
}

function Plate({ cx = 160, cy = 222, rx = 128 }: { cx?: number; cy?: number; rx?: number }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy + 9} rx={rx * 0.92} ry={16} fill="#3A2213" opacity={0.12} />
      <ellipse cx={cx} cy={cy + 3} rx={rx} ry={22} fill={C.plateEdge} />
      <ellipse cx={cx} cy={cy} rx={rx} ry={20} fill={C.plate} />
    </g>
  )
}

function Cherry({ x, y, r = 11 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <path d={`M${x},${y - r + 2} q6,-18 18,-22`} stroke="#5A3319" strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <circle cx={x} cy={y} r={r} fill={C.cherry} />
      <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.28} fill="#FFFBF6" opacity={0.55} />
    </g>
  )
}

/** Gotas de calda ao longo da borda frontal de uma elipse. */
function ellipseDripPath(cx: number, cy: number, rx: number, ry: number, drips: [number, number, number][]) {
  // drips: [ângulo em graus (180 = esquerda, 0 = direita), largura, comprimento]
  const steps = 60
  let d = `M${cx - rx},${cy}`
  const sorted = [...drips].sort((a, b) => b[0] - a[0])
  let di = 0
  for (let i = 0; i <= steps; i++) {
    const deg = 180 - (i * 180) / steps
    const t = (deg * Math.PI) / 180
    const x = cx + rx * Math.cos(t)
    const y = cy + ry * Math.sin(t) + 8
    d += ` L${x.toFixed(1)},${y.toFixed(1)}`
    while (di < sorted.length && deg <= sorted[di][0]) {
      const [, w, len] = sorted[di]
      d += ` L${(x - w / 2).toFixed(1)},${y.toFixed(1)} L${(x - w / 2).toFixed(1)},${(y + len).toFixed(1)} A${w / 2},${w / 2} 0 0 0 ${(x + w / 2).toFixed(1)},${(y + len).toFixed(1)} L${(x + w / 2).toFixed(1)},${y.toFixed(1)}`
      di++
    }
  }
  d += ` L${cx + rx},${cy} A${rx},${ry} 0 0 0 ${cx - rx},${cy} Z`
  return d
}

function Cake({ body, bodyShade, top, drip }: { body: string; bodyShade: string; top: string; drip: string }) {
  const id = useId()
  const cx = 160, topY = 108, bottomY = 200, rx = 98, ry = 24
  return (
    <g>
      <defs>
        <linearGradient id={`${id}b`} x1="0" x2="1">
          <stop offset="0" stopColor={body} />
          <stop offset="0.55" stopColor={body} />
          <stop offset="1" stopColor={bodyShade} />
        </linearGradient>
      </defs>
      <Plate />
      <path d={`M${cx - rx},${topY} L${cx - rx},${bottomY} A${rx},${ry} 0 0 0 ${cx + rx},${bottomY} L${cx + rx},${topY} Z`} fill={`url(#${id}b)`} />
      <ellipse cx={cx} cy={topY} rx={rx} ry={ry} fill={top} />
      <path d={ellipseDripPath(cx, topY, rx, ry, [[150, 16, 30], [128, 20, 50], [106, 14, 24], [86, 22, 60], [62, 16, 32], [40, 18, 44]])} fill={drip} />
      <ellipse cx={cx - 18} cy={topY - 6} rx={46} ry={8} fill="#FFFBF6" opacity={0.18} />
      <rect x={cx - rx + 10} y={topY + 62} width={6} height={bottomY - topY - 52} rx={3} fill="#FFFBF6" opacity={0.25} />
      <Cherry x={cx - 34} y={topY - 8} />
      <Cherry x={cx + 4} y={topY - 14} r={12} />
      <Cherry x={cx + 40} y={topY - 4} r={10} />
    </g>
  )
}

function Slice({ layers, top, berries }: { layers: string[]; top: string; berries: boolean }) {
  const id = useId()
  // fatia em perspectiva: face cortada (frente) + lateral com casca
  const front = 'M58,150 L268,132 L268,206 L58,212 Z'
  const back = 'M268,132 L292,118 L292,188 L268,206 Z'
  const topFace = 'M58,150 L230,96 Q270,100 292,118 L268,132 Z'
  const bandH = 64 / layers.length
  return (
    <g>
      <defs>
        <clipPath id={`${id}f`}>
          <path d={front} />
        </clipPath>
      </defs>
      <Plate cy={222} rx={140} />
      <path d={back} fill={C.creamShade} />
      <g clipPath={`url(#${id}f)`}>
        {layers.map((c, i) => (
          <rect key={i} x={50} y={140 + i * bandH} width={230} height={bandH + 1} fill={c} />
        ))}
      </g>
      <path d={topFace} fill={top} />
      <path d="M58,150 L268,132 L268,140 L58,159 Z" fill={top} />
      <path d="M90,154 q4,14 0,22 M150,149 q5,18 0,28 M215,143 q4,12 0,18" stroke={top} strokeWidth={9} strokeLinecap="round" fill="none" />
      {berries ? (
        <g>
          <Cherry x={180} y={104} r={12} />
          <Cherry x={226} y={110} r={10} />
          {[[150, 116], [200, 122], [246, 124]].map(([x, y]) => (
            <ellipse key={`${x}${y}`} cx={x} cy={y} rx={9} ry={4} fill="#FFFBF6" stroke="#EBD8BD" strokeWidth={1.5} />
          ))}
        </g>
      ) : (
        <g>
          {[[150, 112], [176, 104], [205, 100], [232, 106], [200, 118]].map(([x, y], i) => (
            <rect key={i} x={x} y={y} width={16} height={9} rx={3} transform={`rotate(${(i * 23) % 50 - 20} ${x} ${y})`} fill={i % 2 ? C.chocDeep : C.chocLight} />
          ))}
        </g>
      )}
    </g>
  )
}

function Sweets({ colors, sprinkle }: { colors: [string, string, string]; sprinkle: string[] }) {
  const cup = (x: number, y: number, w: number, fill: string, ball: string) => {
    const h = w * 0.55
    const flutes = Array.from({ length: 7 }, (_, i) => x - w / 2 + 6 + (i * (w - 12)) / 6)
    return (
      <g>
        <ellipse cx={x} cy={y + h + 4} rx={w * 0.55} ry={8} fill="#3A2213" opacity={0.12} />
        <path d={`M${x - w / 2},${y} L${x + w / 2},${y} L${x + w / 2 - 10},${y + h} L${x - w / 2 + 10},${y + h} Z`} fill={fill} />
        {flutes.map((fx, i) => (
          <line key={i} x1={fx} y1={y + 2} x2={x + (fx - x) * 0.8} y2={y + h - 2} stroke="#3A2213" strokeOpacity={0.18} strokeWidth={2} />
        ))}
        <circle cx={x} cy={y - w * 0.18} r={w * 0.4} fill={ball} />
        <circle cx={x - w * 0.14} cy={y - w * 0.32} r={w * 0.08} fill="#FFFBF6" opacity={0.35} />
        {sprinkle.map((c, i) => (
          <rect
            key={i}
            x={x - w * 0.28 + ((i * 37) % (w * 0.56))}
            y={y - w * 0.42 + ((i * 23) % (w * 0.36))}
            width={7}
            height={3}
            rx={1.5}
            fill={c}
            transform={`rotate(${(i * 47) % 180} ${x} ${y - w * 0.18})`}
          />
        ))}
      </g>
    )
  }
  return (
    <g>
      <Plate cy={214} rx={136} />
      {cup(104, 146, 76, '#8A5A33', colors[0])}
      {cup(216, 140, 76, '#8A5A33', colors[1])}
      {cup(160, 172, 88, C.cherryDeep, colors[2])}
    </g>
  )
}

function Coxinha() {
  const id = useId()
  const shape = (x: number, y: number, s: number, rot: number) => (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <clipPath id={`${id}c${x}`}>
        <path d="M0,-70 C26,-44 50,-10 46,22 C42,48 -42,48 -46,22 C-50,-10 -26,-44 0,-70Z" />
      </clipPath>
      <path d="M0,-70 C26,-44 50,-10 46,22 C42,48 -42,48 -46,22 C-50,-10 -26,-44 0,-70Z" fill={`url(#${id}g)`} />
      <g clipPath={`url(#${id}c${x})`}>
        {Array.from({ length: 22 }, (_, i) => (
          <circle key={i} cx={((i * 29) % 80) - 40} cy={((i * 41) % 100) - 55} r={1.8} fill={C.friedDeep} opacity={0.55} />
        ))}
      </g>
      <path d="M-22,-30 C-30,-12 -32,6 -28,18" stroke="#FFE3A8" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.45} />
    </g>
  )
  return (
    <g>
      <defs>
        <linearGradient id={`${id}g`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#E8A453" />
          <stop offset="1" stopColor={C.friedDeep} />
        </linearGradient>
      </defs>
      <Plate cy={214} rx={132} />
      {shape(118, 168, 0.95, -12)}
      {shape(204, 160, 1.08, 10)}
    </g>
  )
}

function Empada() {
  const pie = (x: number, y: number, w: number) => (
    <g>
      <path d={`M${x - w / 2},${y} L${x - w / 2 + 8},${y + w * 0.42} L${x + w / 2 - 8},${y + w * 0.42} L${x + w / 2},${y} Z`} fill={C.friedDeep} />
      {Array.from({ length: 9 }, (_, i) => {
        const fx = x - w / 2 + 4 + (i * (w - 8)) / 8
        return <line key={i} x1={fx} y1={y + 3} x2={x + (fx - x) * 0.88} y2={y + w * 0.42 - 3} stroke="#7A3F14" strokeOpacity={0.35} strokeWidth={3} />
      })}
      <ellipse cx={x} cy={y} rx={w / 2} ry={w * 0.16} fill="#EBAE5E" />
      <ellipse cx={x} cy={y - 4} rx={w * 0.38} ry={w * 0.12} fill="#F3C47E" />
      <path d={`M${x - w * 0.2},${y - 6} q${w * 0.2},-8 ${w * 0.4},0`} stroke="#FFF4E4" strokeOpacity={0.5} strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  )
  return (
    <g>
      <Plate cy={212} rx={136} />
      {pie(110, 150, 96)}
      {pie(214, 140, 96)}
      {pie(162, 180, 104)}
    </g>
  )
}

function Risole() {
  const one = (x: number, y: number, rot: number, s: number) => (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M-62,10 A62,58 0 0 1 62,10 Q0,22 -62,10Z" fill={C.fried} />
      <path d="M-62,10 Q0,22 62,10 Q0,30 -62,10Z" fill={C.friedDeep} />
      {Array.from({ length: 16 }, (_, i) => (
        <circle key={i} cx={((i * 31) % 100) - 50} cy={-((i * 17) % 40) - 4} r={1.8} fill={C.friedDeep} opacity={0.5} />
      ))}
      <path d="M-36,-26 Q-14,-44 14,-42" stroke="#FFE3A8" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.45} />
    </g>
  )
  return (
    <g>
      <Plate cy={214} rx={134} />
      {one(116, 186, -8, 0.95)}
      {one(204, 176, 7, 1.05)}
    </g>
  )
}

function Quibe() {
  const one = (x: number, y: number, rot: number) => (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d="M-64,0 Q-30,-34 0,-34 Q30,-34 64,0 Q30,34 0,34 Q-30,34 -64,0Z" fill="#B5692A" />
      <path d="M-64,0 Q-30,-34 0,-34 Q30,-34 64,0 Q20,-14 -64,0Z" fill="#CF8A45" />
      {Array.from({ length: 14 }, (_, i) => (
        <circle key={i} cx={((i * 29) % 90) - 45} cy={((i * 13) % 34) - 14} r={1.6} fill="#7A3F14" opacity={0.45} />
      ))}
    </g>
  )
  return (
    <g>
      <Plate cy={214} rx={134} />
      {one(110, 184, -14)}
      {one(210, 178, 12)}
    </g>
  )
}

function Croissant() {
  return (
    <g>
      <Plate cy={214} rx={136} />
      <g transform="translate(160 168)">
        <path d="M-110,18 Q-100,-40 -40,-58 Q0,-70 40,-58 Q100,-40 110,18 Q80,4 60,24 Q40,-10 0,-14 Q-40,-10 -60,24 Q-80,4 -110,18Z" fill={C.fried} />
        <path d="M-40,-58 Q-30,-10 -60,24 M0,-66 L0,-14 M40,-58 Q30,-10 60,24" stroke={C.friedDeep} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
        <path d="M-70,-34 Q-40,-56 -10,-60" stroke="#FFE3A8" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.5} />
      </g>
    </g>
  )
}

function DrinkHot() {
  return (
    <g>
      <Plate cy={214} rx={110} />
      <path d="M244,150 q34,0 34,24 t-34,24" stroke={C.plateEdge} strokeWidth={12} fill="none" />
      <path d="M96,118 L244,118 L232,200 Q228,214 212,214 L128,214 Q112,214 108,200Z" fill={C.plate} stroke={C.plateEdge} strokeWidth={3} />
      <ellipse cx={170} cy={118} rx={74} ry={16} fill={C.chocLight} />
      <ellipse cx={170} cy={116} rx={60} ry={11} fill="#E7BC86" />
      <path d="M150,116 q20,-8 40,0 q-20,8 -40,0Z" fill="#FFF4E4" opacity={0.8} />
      <path d="M150,96 q-10,-16 4,-30 M176,92 q-10,-16 4,-30 M200,96 q-10,-16 4,-30" stroke="#C7A383" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.6} />
    </g>
  )
}

function DrinkCold({ fill }: { fill: string }) {
  return (
    <g>
      <Plate cy={218} rx={100} />
      <rect x={196} y={52} width={10} height={90} rx={5} transform="rotate(14 201 97)" fill={C.cherry} />
      <path d="M112,86 L228,86 L214,212 Q212,220 204,220 L136,220 Q128,220 126,212Z" fill="#FFFBF6" opacity={0.65} stroke={C.plateEdge} strokeWidth={3} />
      <path d="M118,110 L222,110 L212,208 Q210,214 204,214 L136,214 Q130,214 128,208Z" fill={fill} />
      <ellipse cx={170} cy={110} rx={52} ry={7} fill="#FFFBF6" opacity={0.35} />
      <rect x={132} y={124} width={7} height={70} rx={3.5} fill="#FFFBF6" opacity={0.35} />
    </g>
  )
}

export function Art({ kind, className = '', label }: { kind: ArtKind; className?: string; label?: string }) {
  let content
  switch (kind) {
    case 'cake-chocolate':
      content = <Cake body={C.choc} bodyShade={C.chocDeep} top={C.chocLight} drip={C.chocDeep} />
      break
    case 'cake-vanilla':
      content = <Cake body={C.vanilla} bodyShade={C.vanillaShade} top={C.cream} drip={C.caramel} />
      break
    case 'slice-classic':
      content = <Slice layers={[C.vanilla, C.caramel, C.vanilla, C.caramel, C.vanilla]} top={C.cream} berries />
      break
    case 'slice-chocolate':
      content = <Slice layers={[C.choc, C.chocLight, C.choc, C.chocLight, C.choc]} top={C.chocDeep} berries={false} />
      break
    case 'sweets-brigadeiro':
      content = <Sweets colors={[C.chocDeep, C.choc, C.chocDeep]} sprinkle={[C.chocLight, '#2A170B', C.chocLight, '#2A170B', C.chocLight]} />
      break
    case 'sweets-mixed':
      content = <Sweets colors={['#FFF4E4', '#E79A8C', C.chocDeep]} sprinkle={[C.cherry, '#FFF4E4', C.caramel]} />
      break
    case 'savory-coxinha':
      content = <Coxinha />
      break
    case 'savory-empada':
      content = <Empada />
      break
    case 'savory-risole':
      content = <Risole />
      break
    case 'savory-quibe':
      content = <Quibe />
      break
    case 'savory-croissant':
      content = <Croissant />
      break
    case 'drink-hot':
      content = <DrinkHot />
      break
    case 'drink-cold':
      content = <DrinkCold fill="#5A3319" />
      break
    case 'drink-juice':
      content = <DrinkCold fill="#F0A23A" />
      break
  }
  return (
    <svg viewBox="0 30 320 220" className={`block h-auto w-full ${className}`} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {content}
    </svg>
  )
}

/** Usa a foto real quando existir; senão, a ilustração provisória. */
export function ProductVisual({ image, art, alt, className = '' }: { image?: string; art: ArtKind; alt: string; className?: string }) {
  if (image) return <img src={image} alt={alt} loading="lazy" decoding="async" className={`h-full w-full object-cover ${className}`} />
  return <Art kind={art} className={className} label={`Ilustração: ${alt}`} />
}
