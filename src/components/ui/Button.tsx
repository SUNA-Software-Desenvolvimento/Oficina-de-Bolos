import type { Icon } from '@phosphor-icons/react'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'light' | 'outline-light'

const base =
  'group inline-flex min-h-11 items-center justify-center gap-3 rounded-full font-semibold transition-all duration-500 ease-[var(--ease-spring)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'bg-cherry-600 text-crumb hover:bg-cherry-700 shadow-[0_14px_30px_-16px_rgb(184_61_23/0.8)]',
  outline: 'text-cocoa-900 ring-1 ring-cocoa-900/25 hover:ring-cocoa-900/60 hover:bg-cocoa-900/[0.04]',
  light: 'bg-crumb text-cocoa-900 hover:bg-peach-100',
  'outline-light': 'text-crumb ring-1 ring-crumb/30 hover:ring-crumb/70 hover:bg-crumb/[0.06]',
}

const iconWrap: Record<Variant, string> = {
  primary: 'bg-crumb/15',
  outline: 'bg-cocoa-900/[0.07]',
  light: 'bg-cocoa-900/[0.07]',
  'outline-light': 'bg-crumb/12',
}

interface Common {
  variant?: Variant
  icon?: Icon
  size?: 'md' | 'lg'
  children: ReactNode
  className?: string
}

function Inner({ icon: IconCmp, variant = 'primary', children }: Pick<Common, 'icon' | 'variant' | 'children'>) {
  return (
    <>
      <span>{children}</span>
      {IconCmp && (
        <span
          className={`grid size-8 shrink-0 place-items-center rounded-full transition-transform duration-500 ease-[var(--ease-spring)] group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:scale-105 ${iconWrap[variant]}`}
        >
          <IconCmp size={16} weight="bold" aria-hidden />
        </span>
      )}
    </>
  )
}

const pad = (icon: boolean, size: 'md' | 'lg') =>
  size === 'lg' ? (icon ? 'py-2 pl-6 pr-2 text-[1rem]' : 'px-7 py-3.5 text-[1rem]') : icon ? 'py-1.5 pl-5 pr-1.5 text-[0.95rem]' : 'px-5 py-2.5 text-[0.95rem]'

export function Button({ variant = 'primary', icon, size = 'md', children, className = '', ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className={`${base} ${variants[variant]} ${pad(!!icon, size)} ${className}`} {...rest}>
      <Inner icon={icon} variant={variant}>
        {children}
      </Inner>
    </button>
  )
}

export function LinkButton({ variant = 'primary', icon, size = 'md', children, className = '', ...rest }: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`${base} ${variants[variant]} ${pad(!!icon, size)} ${className}`} {...rest}>
      <Inner icon={icon} variant={variant}>
        {children}
      </Inner>
    </a>
  )
}

export function DemoBadge({ className = '', tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  return (
    <span
      title="Item demonstrativo: dados reais ainda serão cadastrados pela Oficina de Bolos"
      className={`inline-flex items-center rounded-full border border-dashed px-2.5 py-0.5 text-[0.75rem] font-semibold ${
        tone === 'dark' ? 'border-cocoa-500/60 text-cocoa-700' : 'border-caramel-200/60 text-caramel-200'
      } ${className}`}
    >
      Exemplo
    </span>
  )
}
