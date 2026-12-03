import { ArrowLeft, ArrowRight, Check, ShoppingBagOpen } from '@phosphor-icons/react'
import { useMemo, useState } from 'react'
import { pieBuilder } from '../../data/catalog'
import type { PieBuilderStep, PieOption, PieStepId } from '../../data/types'
import { formatPrice } from '../../lib/format'
import { useCart } from '../../store/cart'
import { useUi } from '../../store/ui'
import { Button } from '../ui/Button'
import { Sheet } from '../ui/Sheet'

type Selection = Partial<Record<PieStepId, string[]>>
type Variants = Record<string, string>

const steps = pieBuilder.steps
const SUMMARY = steps.length // índice da etapa de resumo
const stepById = (id: PieStepId) => steps.find((s) => s.id === id)!
const optionById = (step: PieStepId, id: string) => stepById(step).options.find((o) => o.id === id)

function isBlocked(o: PieOption, sel: Selection) {
  if (!o.requires) return false
  const chosen = sel[o.requires.step] ?? []
  return !chosen.some((c) => o.requires!.optionIds.includes(c))
}

function stepError(step: PieBuilderStep, sel: Selection, variants: Variants): string | null {
  const chosen = sel[step.id] ?? []
  if (chosen.length < step.minChoices) return step.minChoices === 1 ? `Escolha ${step.title.toLowerCase()}.` : `Escolha pelo menos ${step.minChoices} opções.`
  const missingVariant = chosen.map((id) => optionById(step.id, id)).find((o) => o?.variants && !variants[o.id])
  if (missingVariant) return `Escolha o tipo de ${missingVariant.label.toLowerCase()}.`
  return null
}

function describe(step: PieBuilderStep, sel: Selection, variants: Variants) {
  return (sel[step.id] ?? [])
    .map((id) => {
      const o = optionById(step.id, id)
      if (!o) return ''
      if (step.id === 'weight') return `${o.label} · ${o.servings} pessoas`
      return variants[o.id] ? `${o.label} (${variants[o.id].toLowerCase()})` : o.label
    })
    .filter(Boolean)
    .join(', ')
}

function Builder({ onDone }: { onDone: () => void }) {
  const { addCustom, open } = useCart()
  const [index, setIndex] = useState(0)
  const [sel, setSel] = useState<Selection>({})
  const [variants, setVariants] = useState<Variants>({})
  const [notes, setNotes] = useState('')
  const [tried, setTried] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)

  const step = steps[index]
  const weight = optionById('weight', sel.weight?.[0] ?? '')
  const doughPairs = optionById('dough', sel.dough?.[0] ?? '')?.pairsWith ?? []
  const error = step ? stepError(step, sel, variants) : null
  const firstInvalid = useMemo(() => steps.findIndex((s) => stepError(s, sel, variants)), [sel, variants])

  const toggle = (s: PieBuilderStep, o: PieOption) => {
    setNotice(null)
    setSel((prev) => {
      const cur = prev[s.id] ?? []
      let next: string[]
      if (s.maxChoices === 1) next = cur[0] === o.id && !s.required ? [] : [o.id]
      else if (cur.includes(o.id)) next = cur.filter((x) => x !== o.id)
      else if (cur.length >= s.maxChoices) return prev
      else next = [...cur, o.id]
      const updated = { ...prev, [s.id]: next }
      // cobertura incompatível com a nova massa é desmarcada, com aviso
      if (s.id === 'dough') {
        const top = optionById('topping', updated.topping?.[0] ?? '')
        if (top && isBlocked(top, updated)) {
          updated.topping = []
          setNotice(`${top.label} só acompanha a massa branca. Escolha a cobertura de novo.`)
        }
      }
      return updated
    })
  }

  const go = (to: number) => {
    setTried(false)
    setIndex(to)
    document.getElementById('pie-body')?.scrollTo({ top: 0 })
  }
  const next = () => {
    if (error) return setTried(true)
    go(index + 1)
  }

  const finish = () => {
    if (firstInvalid !== -1) return go(firstInvalid)
    const details = steps
      .filter((s) => s.id !== 'weight' && s.id !== 'notes')
      .map((s) => {
        const d = describe(s, sel, variants)
        return d ? `${s.title}: ${d}` : ''
      })
      .filter(Boolean)
    addCustom({
      productId: 'torta-classica-personalizada',
      name: pieBuilder.name,
      optionId: weight!.id,
      optionLabel: `${weight!.label} · ${weight!.servings} pessoas`,
      unitPriceCents: weight!.priceCents ?? null,
      quantity: 1,
      note: notes.trim(),
      demo: false,
      details,
      approximate: true,
    })
    onDone()
    open()
  }

  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_16rem]">
      <div className="min-w-0">
        {/* progresso */}
        <ol className="no-scrollbar -mx-1 mb-6 flex gap-1.5 overflow-x-auto px-1 pb-1" aria-label="Etapas">
          {[...steps, { id: 'summary', title: 'Resumo' } as const].map((s, i) => {
            const done = i < steps.length && !stepError(s as PieBuilderStep, sel, variants)
            const reachable = i <= index || i <= (firstInvalid === -1 ? SUMMARY : firstInvalid)
            return (
              <li key={s.id} className="shrink-0">
                <button
                  type="button"
                  disabled={!reachable}
                  onClick={() => go(i)}
                  aria-current={i === index ? 'step' : undefined}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-[0.8125rem] font-semibold transition ${
                    i === index ? 'bg-cocoa-900 text-crumb' : done ? 'bg-peach-100 text-cocoa-800' : 'text-ink-soft ring-1 ring-cocoa-900/10'
                  } disabled:opacity-40`}
                >
                  {done && i !== index ? <Check size={13} weight="bold" aria-hidden /> : <span className="tabular">{i + 1}</span>}
                  {s.title}
                </button>
              </li>
            )
          })}
        </ol>

        {step ? (
          <fieldset>
            <legend className="font-display text-[1.6rem] font-medium text-cocoa-900">
              {step.title}
              {!step.required && <span className="ml-2 font-sans text-[0.875rem] font-medium text-cocoa-500">opcional</span>}
            </legend>
            {step.description && <p className="mt-1 text-[0.95rem] text-ink-soft">{step.description}</p>}
            {step.id === 'fillings' && sel.dough?.[0] && (
              <p className="mt-1 text-[0.875rem] text-ink-soft">
                Os sabores marcados com <span className="font-semibold text-cherry-700">combina</span> vão bem com a massa escolhida.
              </p>
            )}

            {step.id === 'notes' ? (
              <label className="mt-4 grid gap-1.5">
                <span className="text-[0.875rem] font-semibold text-cocoa-900">Algo mais que a loja precise saber?</span>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={4}
                  placeholder="Frase no topo, data da festa, alergias…"
                  className="resize-y rounded-xl bg-crumb px-3 py-2.5 text-[16px] ring-1 ring-cocoa-900/15 placeholder:text-cocoa-300 focus:outline-none focus:ring-2 focus:ring-cherry-400"
                />
              </label>
            ) : (
              <div className={`mt-4 grid gap-2 ${step.id === 'weight' ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
                {step.options.map((o) => {
                  const chosen = (sel[step.id] ?? []).includes(o.id)
                  const blocked = isBlocked(o, sel)
                  const full = !chosen && step.maxChoices > 1 && (sel[step.id]?.length ?? 0) >= step.maxChoices
                  const pairs = step.id === 'fillings' && doughPairs.includes(o.label)
                  return (
                    <div key={o.id} className={`rounded-2xl ring-1 transition ${chosen ? 'bg-cocoa-900 text-crumb ring-cocoa-900' : 'bg-crumb ring-cocoa-900/12'}`}>
                      <label className={`flex min-h-12 cursor-pointer items-start gap-3 px-4 py-3 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-45 has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-cherry-400 rounded-2xl`}>
                        <input
                          type={step.maxChoices === 1 ? 'radio' : 'checkbox'}
                          name={step.id}
                          checked={chosen}
                          disabled={blocked || full}
                          onChange={() => toggle(step, o)}
                          className="sr-only"
                        />
                        <span
                          className={`mt-0.5 grid size-5 shrink-0 place-items-center border-[1.5px] ${step.maxChoices === 1 ? 'rounded-full' : 'rounded-md'} ${
                            chosen ? 'border-crumb bg-crumb text-cocoa-900' : 'border-cocoa-500/50'
                          }`}
                          aria-hidden
                        >
                          {chosen && <Check size={12} weight="bold" />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-x-2 font-semibold">
                            {o.label}
                            {pairs && <span className={`text-[0.75rem] font-semibold ${chosen ? 'text-caramel-200' : 'text-cherry-700'}`}>combina</span>}
                          </span>
                          {step.id === 'weight' && (
                            <span className={`tabular block text-[0.875rem] ${chosen ? 'text-caramel-200' : 'text-ink-soft'}`}>
                              {o.servings} pessoas · {formatPrice(o.priceCents ?? null)}
                            </span>
                          )}
                          {(o.note || (blocked && o.requires)) && (
                            <span className={`block text-[0.8125rem] ${chosen ? 'text-caramel-200' : 'text-ink-soft'}`}>{o.note}</span>
                          )}
                        </span>
                      </label>
                      {chosen && o.variants && (
                        <div className="flex flex-wrap gap-2 px-4 pb-3" role="radiogroup" aria-label={`Tipo de ${o.label.toLowerCase()}`}>
                          {o.variants.map((v) => (
                            <button
                              key={v}
                              type="button"
                              role="radio"
                              aria-checked={variants[o.id] === v}
                              onClick={() => setVariants((p) => ({ ...p, [o.id]: v }))}
                              className={`min-h-10 rounded-full px-3.5 text-[0.85rem] font-semibold transition ${
                                variants[o.id] === v ? 'bg-crumb text-cocoa-900' : 'text-caramel-200 ring-1 ring-crumb/30'
                              }`}
                            >
                              {v}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
            {notice && (
              <p role="status" className="mt-3 rounded-xl bg-peach-100 px-3 py-2 text-[0.875rem] text-cocoa-800">
                {notice}
              </p>
            )}
            {tried && error && (
              <p role="alert" className="mt-3 text-[0.9rem] font-semibold text-cherry-700">
                {error}
              </p>
            )}
          </fieldset>
        ) : (
          <section aria-labelledby="pie-summary-title">
            <h3 id="pie-summary-title" className="font-display text-[1.6rem] font-medium text-cocoa-900">
              Resumo da sua torta
            </h3>
            <dl className="mt-4 divide-y divide-dashed divide-cocoa-900/12 rounded-2xl bg-crumb px-4 ring-1 ring-cocoa-900/10">
              {steps.map((s, i) => {
                const value = s.id === 'notes' ? notes.trim() : describe(s, sel, variants)
                return (
                  <div key={s.id} className="flex items-start justify-between gap-4 py-3">
                    <dt className="text-[0.875rem] font-semibold text-cocoa-500">{s.title}</dt>
                    <dd className="flex items-start gap-3 text-right text-[0.95rem] text-cocoa-900">
                      <span>{value || '—'}</span>
                      <button type="button" onClick={() => go(i)} className="shrink-0 text-[0.8125rem] font-semibold text-cherry-700 underline underline-offset-4">
                        Alterar
                      </button>
                    </dd>
                  </div>
                )
              })}
            </dl>
            <ul className="mt-4 grid gap-2 text-[0.8125rem] text-ink-soft">
              {pieBuilder.notices.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* resumo lateral + navegação */}
      <aside className="sticky -bottom-5 z-10 -mx-5 -mb-5 border-t border-cocoa-900/10 bg-crumb/95 px-5 py-3 backdrop-blur md:top-0 md:bottom-auto md:mx-0 md:mb-0 md:self-start md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none">
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-vanilla-100 px-4 py-3 md:block md:p-4">
          <p className="text-[0.8125rem] font-semibold text-cocoa-500">Valor aproximado</p>
          <p className="tabular font-display text-[1.5rem] font-medium leading-none text-cocoa-900 md:mt-1 md:text-[2rem]" aria-live="polite">
            {weight ? formatPrice(weight.priceCents ?? null) : '—'}
          </p>
          <p className="mt-1 hidden text-[0.8125rem] text-ink-soft md:block">
            {weight ? `${weight.label} · ${weight.servings} pessoas · R$ 85/kg` : 'Escolha o peso para ver o valor.'}
          </p>
          <ul className="mt-3 hidden gap-1 text-[0.8125rem] text-cocoa-800 md:grid">
            {steps
              .filter((s) => s.id !== 'weight' && s.id !== 'notes')
              .map((s) => {
                const d = describe(s, sel, variants)
                return d ? (
                  <li key={s.id}>
                    <span className="text-cocoa-500">{s.title}:</span> {d}
                  </li>
                ) : null
              })}
          </ul>
        </div>
        <div className="mt-3 flex gap-2 md:mt-4 md:flex-wrap">
          {index > 0 && (
            <button type="button" onClick={() => go(index - 1)} className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-[0.9rem] font-semibold text-cocoa-900 ring-1 ring-cocoa-900/20">
              <ArrowLeft size={16} aria-hidden /> Voltar
            </button>
          )}
          {index < SUMMARY ? (
            <Button icon={ArrowRight} onClick={next} className="flex-1 justify-between">
              {index === SUMMARY - 1 ? 'Ver resumo' : 'Continuar'}
            </Button>
          ) : (
            <Button icon={ShoppingBagOpen} onClick={finish} className="flex-1 justify-between">
              Adicionar ao pedido
            </Button>
          )}
        </div>
      </aside>
    </div>
  )
}

export function PieBuilderDialog() {
  const { pieOpen, closePie } = useUi()
  return (
    <Sheet
      open={pieOpen}
      onClose={closePie}
      side="center"
      wide
      labelledBy="pie-builder-title"
      bodyId="pie-body"
      title={
        <>
          <h2 className="text-[1.75rem] font-medium text-cocoa-900">Monte sua torta</h2>
          <p className="mt-1 text-[0.9rem] text-ink-soft">Torta clássica · R$ 85/kg · até 2 recheios</p>
        </>
      }
    >
      {pieOpen && <Builder onDone={closePie} />}
    </Sheet>
  )
}
