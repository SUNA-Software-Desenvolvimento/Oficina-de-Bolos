import { LOGO_CHERRY_PATH, LOGO_CHOCOLATE_PATH, LOGO_VIEWBOX } from './logoPaths'

/** Símbolo original (cupcake sorridente), vetorizado sem alterações de forma ou cor. */
export function LogoSymbol({ className = '', title }: { className?: string; title?: string }) {
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <path fill="#754B27" fillRule="evenodd" d={LOGO_CHOCOLATE_PATH} />
      <path fill="#F15C28" fillRule="evenodd" d={LOGO_CHERRY_PATH} />
    </svg>
  )
}

/**
 * Assinatura: símbolo original + nome em tipografia da marca.
 * `tone="light"` para fundos de chocolate.
 */
export function Logo({ tone = 'dark', compact = false }: { tone?: 'dark' | 'light'; compact?: boolean }) {
  const ink = tone === 'dark' ? 'text-cocoa-900' : 'text-crumb'
  const sub = tone === 'dark' ? 'text-cocoa-500' : 'text-caramel-200/80'
  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5">
      <span
        className={`grid place-items-center rounded-full bg-peach-200 transition-all duration-500 ease-[var(--ease-spring)] ${
          compact ? 'size-10' : 'size-12'
        }`}
      >
        <LogoSymbol className={compact ? 'h-7' : 'h-8'} />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.05rem] font-semibold whitespace-nowrap sm:text-[1.32rem] tracking-[-0.02em] ${ink}`} style={{ fontVariationSettings: "'SOFT' 100, 'opsz' 40" }}>
          Oficina de Bolos
        </span>
        <span className={`mt-1 hidden text-[0.75rem] font-medium sm:block ${sub}`}>Doces e salgados desde 2003</span>
      </span>
    </span>
  )
}
