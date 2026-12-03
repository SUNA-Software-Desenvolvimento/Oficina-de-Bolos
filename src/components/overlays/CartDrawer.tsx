import { ArrowUpRight, Minus, Plus, ShoppingBagOpen, Storefront, Trash, WhatsappLogo } from '@phosphor-icons/react'
import { useState } from 'react'
import { company } from '../../data/company'
import { units } from '../../data/units'
import type { Unit } from '../../data/types'
import { formatPrice } from '../../lib/format'
import { buildOrderMessage, whatsappHref } from '../../lib/whatsapp'
import { useCart } from '../../store/cart'
import { useUi } from '../../store/ui'
import { Button, DemoBadge, LinkButton } from '../ui/Button'
import { Sheet } from '../ui/Sheet'
import { OpenStatus } from '../units/OpenStatus'

export function CartDrawer() {
  const cart = useCart()
  const { openContact } = useUi()
  const [unitId, setUnitId] = useState<Unit['id'] | ''>('')
  const [fulfillment, setFulfillment] = useState<'retirada' | 'entrega'>('retirada')
  const [name, setName] = useState('')
  const [notes, setNotes] = useState('')
  const [tried, setTried] = useState(false)

  const effectiveUnit = unitId || cart.preferredUnit || ''
  const unit = units.find((u) => u.id === effectiveUnit)
  const known = cart.lines.filter((l) => l.unitPriceCents != null)
  const subtotal = known.reduce((s, l) => s + (l.unitPriceCents ?? 0) * l.quantity, 0)
  const empty = cart.lines.length === 0
  const message = unit ? buildOrderMessage({ unit, customerName: name, fulfillment, notes, lines: cart.lines }) : ''

  return (
    <Sheet
      open={cart.isOpen}
      onClose={cart.close}
      labelledBy="cart-title"
      title={
        <>
          <h2 className="text-[1.75rem] font-medium text-cocoa-900">Seu pedido</h2>
          <p className="mt-1 text-[0.875rem] text-ink-soft">
            {empty ? 'Nada por aqui ainda.' : `${cart.count} ${cart.count === 1 ? 'item' : 'itens'}`}
          </p>
        </>
      }
      footer={
        !empty && (
          <div className="grid gap-3">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-[0.95rem] text-ink-soft">{known.length === 0 || known.length === cart.lines.length ? 'Subtotal' : 'Subtotal dos itens com preço'}</span>
              <span className="tabular whitespace-nowrap text-[1.15rem] font-semibold text-cocoa-900">{known.length ? formatPrice(subtotal) : 'A confirmar'}</span>
            </div>
            <p className="text-[0.8125rem] text-ink-soft">
              {cart.lines.some((l) => l.approximate) && '* Tortas por peso: o valor final segue a etiqueta. '}
              Taxa de entrega e valores finais são informados pela loja na confirmação.
            </p>
            {unit ? (
              <LinkButton
                href={whatsappHref(unit.whatsapp, message)}
                target="_blank"
                rel="noopener noreferrer"
                icon={ArrowUpRight}
                size="lg"
                className="w-full justify-between"
              >
                <span className="inline-flex items-center gap-2">
                  <WhatsappLogo size={20} weight="fill" aria-hidden /> Enviar pedido à loja {unit.name}
                </span>
              </LinkButton>
            ) : (
              <Button size="lg" icon={ArrowUpRight} className="w-full justify-between" onClick={() => setTried(true)}>
                Enviar pedido pelo WhatsApp
              </Button>
            )}
            {tried && !unit && (
              <p role="alert" className="text-[0.875rem] font-semibold text-cherry-700">
                Escolha a loja que vai preparar o seu pedido.
              </p>
            )}
          </div>
        )
      }
    >
      {empty ? (
        <div className="flex h-full flex-col items-start gap-5 py-4">
          <div className="grid size-16 place-items-center rounded-full bg-peach-100 text-cocoa-700">
            <ShoppingBagOpen size={30} />
          </div>
          <p className="max-w-[34ch] text-[1rem] text-ink-soft">
            Escolha bolos, tortas, doces e salgados em <strong className="text-cocoa-900">Mais pedidos</strong>. Ao enviar, você recebe a confirmação da loja pelo WhatsApp.
          </p>
          <div className="flex flex-wrap gap-2">
            <LinkButton href="#mais-pedidos" onClick={cart.close} icon={ArrowUpRight}>
              Ver mais pedidos
            </LinkButton>
            <Button
              variant="outline"
              onClick={() => {
                cart.close()
                openContact('encomenda')
              }}
            >
              Falar com uma loja
            </Button>
          </div>
          <div className="mt-auto w-full rounded-2xl bg-vanilla-100 p-4 text-[0.875rem] text-ink-soft">
            <p className="font-semibold text-cocoa-900">Já usa o pedido online da Oficina?</p>
            <p className="mt-1">
              Enquanto o novo sistema de pedidos não fica pronto, a plataforma atual continua disponível.{' '}
              <a className="font-semibold text-cherry-700 underline underline-offset-4" href={company.legacyOrdering.web} target="_blank" rel="noopener noreferrer">
                Abrir plataforma de pedidos
              </a>
            </p>
          </div>
        </div>
      ) : (
        <div className="grid gap-6">
          <ul className="grid gap-3">
            {cart.lines.map((l) => (
              <li key={l.key} className="rounded-2xl bg-vanilla-50 p-4 ring-1 ring-cocoa-900/[0.07]">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-2 font-semibold text-cocoa-900">
                      {l.name} {l.demo && <DemoBadge />}
                    </p>
                    <p className="text-[0.875rem] text-ink-soft">
                      {l.flavor && <span className="font-semibold text-cocoa-800">{l.flavor} · </span>}
                      {l.optionLabel}
                    </p>
                    {l.details && (
                      <ul className="mt-1 grid gap-0.5 text-[0.8125rem] text-ink-soft">
                        {l.details.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <span className="tabular whitespace-nowrap text-[0.95rem] font-semibold text-cocoa-900">
                    {l.unitPriceCents == null ? 'A confirmar' : `${formatPrice(l.unitPriceCents * l.quantity)}${l.approximate ? '*' : ''}`}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <div className="inline-flex items-center rounded-full bg-crumb ring-1 ring-cocoa-900/15" role="group" aria-label={`Quantidade de ${l.name}`}>
                    <button type="button" className="grid size-11 place-items-center rounded-full hover:bg-cocoa-900/5" onClick={() => cart.setQuantity(l.key, l.quantity - 1)} aria-label="Diminuir">
                      <Minus size={14} weight="bold" />
                    </button>
                    <span className="tabular w-7 text-center font-semibold">{l.quantity}</span>
                    <button type="button" className="grid size-11 place-items-center rounded-full hover:bg-cocoa-900/5" onClick={() => cart.setQuantity(l.key, l.quantity + 1)} aria-label="Aumentar">
                      <Plus size={14} weight="bold" />
                    </button>
                  </div>
                  <button type="button" onClick={() => cart.remove(l.key)} className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-[0.875rem] font-medium text-ink-soft hover:bg-cocoa-900/5 hover:text-cherry-700">
                    <Trash size={16} aria-hidden /> Remover
                  </button>
                </div>
                <label className="mt-2 block">
                  <span className="sr-only">Observação para {l.name}</span>
                  <input
                    value={l.note}
                    onChange={(e) => cart.setNote(l.key, e.target.value)}
                    placeholder="Observação deste item (opcional)"
                    className="w-full rounded-xl bg-crumb px-3 py-2.5 text-[16px] ring-1 ring-cocoa-900/10 placeholder:text-cocoa-300 focus:outline-none focus:ring-2 focus:ring-cherry-400"
                  />
                </label>
              </li>
            ))}
          </ul>

          <fieldset>
            <legend className="mb-2 flex items-center gap-2 text-[0.95rem] font-semibold text-cocoa-900">
              <Storefront size={18} aria-hidden /> Loja responsável
            </legend>
            <div className="grid gap-2">
              {units.map((u) => (
                <label
                  key={u.id}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3 ring-1 transition has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-cherry-400 ${
                    effectiveUnit === u.id ? 'bg-cocoa-900 text-crumb ring-cocoa-900' : 'bg-crumb ring-cocoa-900/12 hover:ring-cocoa-900/35'
                  }`}
                >
                  <input
                    type="radio"
                    name="unit"
                    value={u.id}
                    checked={effectiveUnit === u.id}
                    onChange={() => {
                      setUnitId(u.id)
                      cart.setPreferredUnit(u.id)
                    }}
                    className="sr-only"
                  />
                  <span className="font-semibold">
                    {u.name}
                    {u.label && <span className="ml-1.5 text-[0.8125rem] font-medium opacity-70">{u.label}</span>}
                  </span>
                  <OpenStatus unit={u} tone={effectiveUnit === u.id ? 'light' : 'dark'} />
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-[0.95rem] font-semibold text-cocoa-900">Como prefere receber?</legend>
            <div className="inline-flex rounded-full bg-vanilla-100 p-1">
              {(['retirada', 'entrega'] as const).map((f) => (
                <label
                  key={f}
                  className={`min-h-11 cursor-pointer rounded-full px-5 py-2.5 text-[0.9rem] font-semibold transition has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-cherry-400 ${
                    fulfillment === f ? 'bg-crumb text-cocoa-900 shadow-sm' : 'text-ink-soft'
                  }`}
                >
                  <input type="radio" name="fulfillment" value={f} checked={fulfillment === f} onChange={() => setFulfillment(f)} className="sr-only" />
                  {f === 'retirada' ? 'Retirar na loja' : 'Entrega'}
                </label>
              ))}
            </div>
            {fulfillment === 'entrega' && <p className="mt-2 text-[0.8125rem] text-ink-soft">A loja confirma a área e a taxa de entrega pelo WhatsApp.</p>}
          </fieldset>

          <div className="grid gap-3">
            <label className="grid gap-1.5">
              <span className="text-[0.875rem] font-semibold text-cocoa-900">Seu nome (opcional)</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                className="rounded-xl bg-crumb px-3 py-2.5 text-[16px] ring-1 ring-cocoa-900/15 focus:outline-none focus:ring-2 focus:ring-cherry-400"
              />
            </label>
            <label className="grid gap-1.5">
              <span className="text-[0.875rem] font-semibold text-cocoa-900">Observações do pedido</span>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder="Data desejada, horário, frase no topo do bolo…"
                className="resize-y rounded-xl bg-crumb px-3 py-2.5 text-[16px] ring-1 ring-cocoa-900/15 placeholder:text-cocoa-300 focus:outline-none focus:ring-2 focus:ring-cherry-400"
              />
            </label>
          </div>

          <p className="rounded-2xl bg-peach-100 p-4 text-[0.8125rem] text-cocoa-800">
            O envio abre o WhatsApp com o pedido já escrito. <strong>Ele só vale depois que a loja confirmar.</strong> O pedido antecipado com data, horário e acompanhamento de status depende do sistema de pedidos (fase 4).
          </p>
        </div>
      )}
    </Sheet>
  )
}
