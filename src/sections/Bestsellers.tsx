import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, WhatsappLogo } from '@phosphor-icons/react'
import { useRef } from 'react'
import { categories, featuredProducts, productsByCategory } from '../data/catalog'
import type { CategoryId, Product } from '../data/types'
import { formatPrice } from '../lib/format'
import { ProductVisual } from '../components/brand/Art'
import { Drip } from '../components/brand/Drip'
import { Button, DemoBadge } from '../components/ui/Button'
import { useCart } from '../store/cart'
import { useUi } from '../store/ui'

function priceFrom(p: Product) {
  const known = p.options.map((o) => o.priceCents).filter((v): v is number => v != null)
  if (!known.length) return 'Preço a confirmar'
  const multi = known.length < p.options.length || new Set(known).size > 1
  return `${multi ? 'A partir de ' : ''}${formatPrice(Math.min(...known))}${p.approximatePrice ? '*' : ''}`
}

function ProductCard({ p }: { p: Product }) {
  const { add } = useCart()
  const { openProduct, openPie } = useUi()
  const isBuilder = p.id === 'torta-classica'
  const needsChoice = !!p.flavors?.length || p.options.length > 1
  const primary = () => (isBuilder ? openPie() : needsChoice ? openProduct(p) : add(p, p.options[0].id))
  const primaryLabel = isBuilder ? 'Montar' : needsChoice ? 'Escolher' : 'Adicionar'
  return (
    <article className="shell-dark h-full" aria-labelledby={`p-${p.id}`}>
      <div className="core flex h-full flex-col overflow-hidden bg-crumb">
        <button type="button" onClick={() => openProduct(p)} className="group relative block bg-peach-100 px-4 pt-3" aria-label={`Ver detalhes de ${p.name}`} style={{ borderRadius: 0 }}>
          <ProductVisual image={p.image} art={p.art} alt={p.name} className="w-full transition-transform duration-700 ease-[var(--ease-spring)] group-hover:scale-[1.05]" />
          <span className="absolute left-3 top-3 flex gap-1.5">
            {p.source === 'demo' && <DemoBadge className="bg-crumb/80" />}
            {!p.available && <span className="rounded-full bg-cocoa-900 px-2.5 py-0.5 text-[0.75rem] font-semibold text-crumb">Indisponível</span>}
          </span>
        </button>
        <div className="flex flex-1 flex-col gap-2 p-5">
          <p className="text-[0.8125rem] font-semibold text-cocoa-500">{p.group ?? categories.find((c) => c.id === p.category)?.name}</p>
          <h3 id={`p-${p.id}`} className="text-[1.45rem] font-medium text-cocoa-900">
            {p.name}
          </h3>
          <p className="line-clamp-2 text-[0.92rem] text-ink-soft">{p.description}</p>
          <p className="tabular mt-auto whitespace-nowrap pt-3 text-[0.95rem] font-semibold text-cocoa-900">{priceFrom(p)}</p>
          <div className="mt-2 flex gap-2">
            <button
              type="button"
              disabled={!p.available}
              onClick={primary}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-cherry-600 px-4 text-[0.875rem] font-semibold text-crumb transition-all duration-500 ease-[var(--ease-spring)] hover:bg-cherry-700 active:scale-[0.97] disabled:bg-cocoa-900/10 disabled:text-cocoa-500"
              aria-label={p.available && !needsChoice && !isBuilder ? `Adicionar ${p.name} ao pedido` : undefined}
            >
              {p.available ? (
                <>
                  <Plus size={16} weight="bold" aria-hidden /> {primaryLabel}
                </>
              ) : (
                'Indisponível'
              )}
            </button>
            <button
              type="button"
              onClick={() => openProduct(p)}
              className="min-h-11 rounded-full px-4 text-[0.875rem] font-semibold text-cocoa-900 ring-1 ring-cocoa-900/20 transition hover:ring-cocoa-900/50"
            >
              Detalhes
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

export function Bestsellers({ filter, onFilter }: { filter: CategoryId | 'todos'; onFilter: (f: CategoryId | 'todos') => void }) {
  const track = useRef<HTMLUListElement>(null)
  const { openContact } = useUi()
  const list = filter === 'todos' ? featuredProducts : productsByCategory(filter)
  const hasDemo = list.some((p) => p.source === 'demo')
  const scroll = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('li')
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 320) + 16), behavior: 'smooth' })
  }
  const tabs: { id: CategoryId | 'todos'; label: string }[] = [{ id: 'todos', label: 'Todos' }, ...categories.map((c) => ({ id: c.id, label: c.name }))]

  return (
    <section id="mais-pedidos" aria-labelledby="best-title" className="relative bg-cocoa-900 text-crumb">
      <Drip color="#FCF5EC" className="h-[90px] sm:h-[120px]" shine={false} />
      <div className="mx-auto max-w-[1240px] px-5 pb-20 pt-6 sm:px-8 lg:pb-28">
        <div className="reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="best-title" className="text-[clamp(2.1rem,4.2vw,3.5rem)] font-medium text-crumb">
              Mais pedidos
            </h2>
            <p className="mt-3 max-w-[46ch] text-[1.02rem] text-caramel-200">
              {filter === 'todos' ? 'Uma seleção do balcão. Escolha uma categoria para ver o cardápio completo.' : `Cardápio completo de ${categories.find((c) => c.id === filter)?.name.toLowerCase()}: ${list.length} ${list.length === 1 ? 'item' : 'itens'}.`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => scroll(-1)} className="grid size-11 place-items-center rounded-full text-crumb ring-1 ring-crumb/25 transition hover:bg-crumb/10" aria-label="Itens anteriores">
              <ArrowLeft size={18} />
            </button>
            <button type="button" onClick={() => scroll(1)} className="grid size-11 place-items-center rounded-full text-crumb ring-1 ring-crumb/25 transition hover:bg-crumb/10" aria-label="Próximos itens">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div role="group" aria-label="Filtrar por categoria" className="no-scrollbar reveal -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={filter === t.id}
              onClick={() => {
                onFilter(t.id)
                track.current?.scrollTo({ left: 0 })
              }}
              className={`min-h-11 shrink-0 rounded-full px-5 text-[0.92rem] font-semibold transition-all duration-500 ease-[var(--ease-spring)] ${
                filter === t.id ? 'bg-crumb text-cocoa-900' : 'text-caramel-200 ring-1 ring-crumb/20 hover:text-crumb hover:ring-crumb/50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {list.length === 0 && (
          <div className="mt-8 flex flex-col items-start gap-4 rounded-[2rem] p-8 ring-1 ring-crumb/15">
            <p className="max-w-[48ch] text-[1.05rem] text-caramel-200">
              Os bolos ainda não foram cadastrados no cardápio do site. Pergunte às lojas os sabores disponíveis hoje.
            </p>
            <Button variant="light" icon={ArrowUpRight} onClick={() => openContact('encomenda')}>
              <span className="inline-flex items-center gap-2">
                <WhatsappLogo size={18} weight="fill" aria-hidden /> Falar com uma loja
              </span>
            </Button>
          </div>
        )}

        <ul
          ref={track}
          className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:mx-0 sm:scroll-px-0 sm:px-0"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') scroll(1)
            if (e.key === 'ArrowLeft') scroll(-1)
          }}
          aria-label="Produtos em destaque"
        >
          {list.map((p) => (
            <li key={p.id} className="w-[82%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)]">
              <ProductCard p={p} />
            </li>
          ))}
        </ul>

        <p className="mt-6 text-[0.8125rem] text-caramel-200/80">
          {hasDemo && (
            <>
              Itens marcados como <span className="font-semibold text-caramel-200">Exemplo</span> são demonstrativos.{' '}
            </>
          )}
          * Tortas vendidas por peso: o valor final segue o peso da etiqueta.
        </p>
      </div>
    </section>
  )
}
