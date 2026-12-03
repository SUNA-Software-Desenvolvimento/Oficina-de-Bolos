import { ArrowUpRight, Info, Minus, Plus, ShoppingBagOpen } from '@phosphor-icons/react'
import { useState } from 'react'
import { getCategory } from '../../data/catalog'
import type { Product } from '../../data/types'
import { formatPrice } from '../../lib/format'
import { useCart } from '../../store/cart'
import { useUi } from '../../store/ui'
import { ProductVisual } from '../brand/Art'
import { Button, DemoBadge } from '../ui/Button'
import { Sheet } from '../ui/Sheet'

function Body({ product, onDone }: { product: Product; onDone: () => void }) {
  const { add, open } = useCart()
  const { openPie } = useUi()
  const [optionId, setOptionId] = useState(product.options[0].id)
  const [flavor, setFlavor] = useState<string | null>(null)
  const [qty, setQty] = useState(1)
  const [tried, setTried] = useState(false)
  const option = product.options.find((o) => o.id === optionId)!
  const isBuilder = product.id === 'torta-classica'
  const radio =
    'inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 text-[0.9rem] font-medium ring-1 transition has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-cherry-400'

  return (
    <div className="grid gap-6 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]">
      <div className="shell self-start">
        <div className="core aspect-[4/3] overflow-hidden bg-peach-100 p-3">
          <ProductVisual image={product.image} art={product.art} alt={product.name} className="h-full w-full" />
        </div>
      </div>
      <div className="flex flex-col gap-5">
        <p className="text-[1rem] text-ink-soft">{product.description}</p>

        {product.flavors && (
          <fieldset>
            <legend className="mb-2 text-[0.875rem] font-semibold text-cocoa-900">Sabor</legend>
            <div className="flex flex-wrap gap-2">
              {product.flavors.map((f) => (
                <label key={f} className={`${radio} ${f === flavor ? 'bg-cocoa-900 text-crumb ring-cocoa-900' : 'text-cocoa-900 ring-cocoa-900/20 hover:ring-cocoa-900/50'}`}>
                  <input type="radio" name="flavor" value={f} checked={f === flavor} onChange={() => setFlavor(f)} className="sr-only" />
                  {f}
                </label>
              ))}
            </div>
            {tried && !flavor && (
              <p role="alert" className="mt-2 text-[0.875rem] font-semibold text-cherry-700">
                Escolha um sabor.
              </p>
            )}
          </fieldset>
        )}

        {product.options.length > 1 && (
        <fieldset>
          <legend className="mb-2 text-[0.875rem] font-semibold text-cocoa-900">{product.category === 'tortas' ? 'Peso' : 'Opção'}</legend>
          <div className="flex flex-wrap gap-2">
            {product.options.map((o) => (
              <label
                key={o.id}
                className={`inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 text-[0.9rem] font-medium ring-1 transition has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-cherry-400 ${
                  o.id === optionId ? 'bg-cocoa-900 text-crumb ring-cocoa-900' : 'text-cocoa-900 ring-cocoa-900/20 hover:ring-cocoa-900/50'
                }`}
              >
                <input type="radio" name="option" value={o.id} checked={o.id === optionId} onChange={() => setOptionId(o.id)} className="sr-only" />
                {o.label}
              </label>
            ))}
          </div>
        </fieldset>
        )}

        {product.addons && product.addons.length > 0 && (
          <div>
            <p className="mb-1 text-[0.875rem] font-semibold text-cocoa-900">Adicionais disponíveis</p>
            <p className="text-[0.875rem] text-ink-soft">{product.addons.map((a) => a.label).join(', ')}. Combine na confirmação com a loja.</p>
          </div>
        )}

        <div className="flex items-center justify-between gap-4 rounded-2xl bg-vanilla-100 px-4 py-3">
          <span className="text-[0.875rem] text-ink-soft">{product.approximatePrice ? 'Valor aproximado' : 'Valor'}</span>
          <span className="tabular whitespace-nowrap font-semibold text-cocoa-900">{formatPrice(option.priceCents)}</span>
        </div>

        {product.notices && (
          <ul className="grid gap-1.5 rounded-2xl bg-peach-100 p-4 text-[0.8125rem] text-cocoa-800">
            {product.notices.map((n) => (
              <li key={n} className="flex gap-2">
                <Info size={16} className="mt-0.5 shrink-0" aria-hidden /> {n}
              </li>
            ))}
          </ul>
        )}

        {isBuilder ? (
          <Button
            icon={ArrowUpRight}
            onClick={() => {
              onDone()
              openPie()
            }}
          >
            Montar minha torta
          </Button>
        ) : product.available ? (
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center rounded-full ring-1 ring-cocoa-900/20" role="group" aria-label="Quantidade">
              <button type="button" className="grid size-11 place-items-center rounded-full hover:bg-cocoa-900/5" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Diminuir quantidade">
                <Minus size={16} weight="bold" />
              </button>
              <output className="tabular w-8 text-center font-semibold" aria-live="polite">
                {qty}
              </output>
              <button type="button" className="grid size-11 place-items-center rounded-full hover:bg-cocoa-900/5" onClick={() => setQty((q) => q + 1)} aria-label="Aumentar quantidade">
                <Plus size={16} weight="bold" />
              </button>
            </div>
            <Button
              icon={ShoppingBagOpen}
              onClick={() => {
                if (product.flavors && !flavor) return setTried(true)
                add(product, optionId, qty, flavor ?? undefined)
                onDone()
                open()
              }}
            >
              Adicionar ao pedido
            </Button>
          </div>
        ) : (
          <p className="rounded-2xl bg-cocoa-900/5 px-4 py-3 text-[0.9rem] text-cocoa-800">Indisponível no momento. Consulte uma das lojas para encomendar.</p>
        )}
      </div>
    </div>
  )
}

export function ProductDialog() {
  const { product, closeProduct } = useUi()
  return (
    <Sheet
      open={product !== null}
      onClose={closeProduct}
      side="center"
      labelledBy="product-title"
      title={
        product && (
          <>
            <p className="flex items-center gap-2 text-[0.8125rem] font-semibold text-cocoa-500">
              {getCategory(product.category).name}
              {product.source === 'demo' && <DemoBadge />}
            </p>
            <h2 className="mt-1 text-[2rem] font-medium text-cocoa-900">{product.name}</h2>
          </>
        )
      }
    >
      {product && <Body key={product.id} product={product} onDone={closeProduct} />}
    </Sheet>
  )
}
