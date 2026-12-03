import { ArrowUpRight, WhatsappLogo } from '@phosphor-icons/react'
import { CLASSIC_WEIGHTS } from '../data/catalog'
import { formatPrice } from '../lib/format'
import { pieBuilderSteps } from '../data/catalog'
import { Button } from '../components/ui/Button'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useUi } from '../store/ui'

/** Camadas da torta "desmontada", de cima para baixo, ligadas às etapas do configurador. */
const LAYERS = [
  { step: 'topping', label: 'Cobertura', fill: '#FFF4E4', side: '#EBD8BD', h: 18 },
  { step: 'fillings', label: '2º recheio (opcional)', fill: '#5A3319', side: '#3A2213', h: 14 },
  { step: 'dough', label: 'Massa', fill: '#F2D59E', side: '#DDB774', h: 28 },
  { step: 'fillings', label: '1º recheio', fill: '#D39A5B', side: '#B97A3C', h: 14 },
  { step: 'dough', label: 'Massa', fill: '#F2D59E', side: '#DDB774', h: 28 },
] as const

function ExplodedPie() {
  const wide = useMediaQuery('(min-width: 640px)')
  const cx = 230, rx = 150, ry = 34, gap = 46
  const placed = LAYERS.map((l, i) => ({ ...l, top: 70 + LAYERS.slice(0, i).reduce((s, x) => s + x.h + gap, 0) }))
  const last = placed[placed.length - 1]
  const plateY = last.top + last.h + gap + 6
  return (
    <svg viewBox={wide ? '0 0 660 520' : '40 20 380 500'} className="mx-auto w-full max-w-[640px]" role="img" aria-labelledby="pie-svg-title">
      <title id="pie-svg-title">Torta desmontada em camadas: tamanho, massa, recheios, cobertura e adicionais</title>
      {/* prato = tamanho */}
      <ellipse cx={cx} cy={plateY + 10} rx={rx + 34} ry={ry + 6} fill="#3A2213" opacity={0.12} />
      <ellipse cx={cx} cy={plateY + 4} rx={rx + 30} ry={ry + 4} fill="#E9D7C1" />
      <ellipse cx={cx} cy={plateY} rx={rx + 30} ry={ry + 4} fill="#FFFBF6" />
      {[...placed].reverse().map((l, i) => (
        <g key={i}>
          <path d={`M${cx - rx},${l.top} L${cx - rx},${l.top + l.h} A${rx},${ry} 0 0 0 ${cx + rx},${l.top + l.h} L${cx + rx},${l.top} Z`} fill={l.side} />
          <ellipse cx={cx} cy={l.top} rx={rx} ry={ry} fill={l.fill} />
          <ellipse cx={cx - 40} cy={l.top - 6} rx={54} ry={7} fill="#FFFBF6" opacity={0.22} />
        </g>
      ))}
      {/* adicionais: cerejas e raspas sobre a cobertura */}
      <g>
        <path d={`M${cx - 6},${placed[0].top - 34} q8,-20 22,-24`} stroke="#5A3319" strokeWidth={2.6} fill="none" strokeLinecap="round" />
        <circle cx={cx - 6} cy={placed[0].top - 24} r={14} fill="#E2502A" />
        <circle cx={cx - 11} cy={placed[0].top - 29} r={4} fill="#FFFBF6" opacity={0.55} />
        <circle cx={cx + 52} cy={placed[0].top - 6} r={10} fill="#E2502A" />
        <circle cx={cx - 62} cy={placed[0].top - 4} r={10} fill="#B83D17" />
      </g>
      {/* legendas (somente telas largas; no celular a lista em HTML assume) */}
      <g display={wide ? undefined : 'none'} fontFamily="Plus Jakarta Sans Variable, sans-serif" fontSize="17" fontWeight="600" fill="#3A2213">
        <line x1={cx + 70} y1={placed[0].top - 22} x2={470} y2={placed[0].top - 22} stroke="#754B27" strokeOpacity={0.35} strokeDasharray="3 5" />
        <text x={480} y={placed[0].top - 16}>Decoração</text>
        {placed.map((l, i) => (
          <g key={i}>
            <line x1={cx + rx - 6} y1={l.top + l.h / 2} x2={470} y2={l.top + l.h / 2} stroke="#754B27" strokeOpacity={0.35} strokeDasharray="3 5" />
            <text x={480} y={l.top + l.h / 2 + 6}>{l.label}</text>
          </g>
        ))}
        <line x1={cx + rx + 30} y1={plateY} x2={470} y2={plateY} stroke="#754B27" strokeOpacity={0.35} strokeDasharray="3 5" />
        <text x={480} y={plateY + 6}>Peso: 1,6 a 6 kg</text>
      </g>
    </svg>
  )
}

export function PieBuilderCta() {
  const { openContact, openPie } = useUi()
  const steps = pieBuilderSteps.filter((s) => s.id !== 'notes')
  const from = CLASSIC_WEIGHTS[0]
  return (
    <section id="monte-sua-torta" aria-labelledby="pie-title" className="bg-peach-200">
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:py-28">
        <div className="reveal order-2 lg:order-1 lg:col-span-7">
          <ExplodedPie />
        </div>
        <div className="reveal order-1 lg:order-2 lg:col-span-5">
          <p className="text-[0.95rem] font-semibold text-cherry-700">Do seu jeito, camada por camada</p>
          <h2 id="pie-title" className="mt-3 text-[clamp(2.3rem,4.6vw,3.8rem)] font-medium text-cocoa-900">
            Monte sua própria torta
          </h2>
          <p className="mt-5 max-w-[42ch] text-[1.05rem] text-cocoa-800">
            Escolha o peso, a massa, a cobertura, um ou dois recheios e a decoração. O valor aparece a cada escolha, e a loja confirma antes de preparar.
          </p>
          <ol className="mt-6 flex flex-wrap gap-2" aria-label="Etapas da montagem">
            {steps.map((s, i) => (
              <li key={s.id} className="inline-flex items-center gap-2 rounded-full bg-crumb/70 py-1.5 pl-1.5 pr-3.5 text-[0.875rem] font-semibold text-cocoa-900">
                <span className="tabular grid size-6 place-items-center rounded-full bg-cocoa-900 text-[0.75rem] text-crumb">{i + 1}</span>
                {s.title}
                {!s.required && s.id !== 'decor-extra' && <span className="font-medium text-cocoa-500">(opcional)</span>}
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[1rem] text-cocoa-900">
            <span className="font-semibold">Tortas clássicas: R$ 85/kg.</span> A partir de{' '}
            <span className="tabular whitespace-nowrap font-semibold">{formatPrice(from.reais * 100)}</span> ({from.kg.toLocaleString('pt-BR')} kg, {from.servings} pessoas).
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button size="lg" icon={ArrowUpRight} onClick={openPie}>
              Montar minha torta
            </Button>
            <Button size="lg" variant="outline" onClick={() => openContact('torta')}>
              <span className="inline-flex items-center gap-2">
                <WhatsappLogo size={20} weight="fill" aria-hidden /> Tirar dúvidas
              </span>
            </Button>
          </div>
          <p className="mt-4 max-w-[46ch] text-[0.8125rem] text-cocoa-800/80">
            Os valores são de referência e o preço final segue o peso da etiqueta. Também temos tortas especiais (R$ 100/kg), com encomenda de até 48h de antecedência.
          </p>
        </div>
      </div>
    </section>
  )
}
