import { ArrowUpRight, MapPin, Phone, ShoppingBagOpen, WhatsappLogo } from '@phosphor-icons/react'
import { useState } from 'react'
import { units } from '../data/units'
import type { Unit } from '../data/types'
import { mapsHref, telHref } from '../lib/format'
import { nowInSaoLuis, summarizeHours } from '../lib/hours'
import { greetingFor, whatsappHref } from '../lib/whatsapp'
import { OpenStatus } from '../components/units/OpenStatus'
import { useCart } from '../store/cart'

function UnitDetail({ unit }: { unit: Unit }) {
  const { setPreferredUnit, open } = useCart()
  const today = nowInSaoLuis().weekday
  const rows = summarizeHours(unit)
  return (
    <div className="shell h-full">
      <div className="core flex h-full flex-col gap-7 bg-crumb p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[0.875rem] font-semibold text-cocoa-500">{unit.label ?? 'Loja'}</p>
            <h3 className="mt-1 text-[clamp(2.2rem,4vw,3rem)] font-medium text-cocoa-900">{unit.name}</h3>
          </div>
          <OpenStatus unit={unit} />
        </div>

        <dl className="grid gap-6 sm:grid-cols-2">
          <div>
            <dt className="text-[0.8125rem] font-semibold text-cocoa-500">Endereço</dt>
            <dd className="mt-1 text-[1rem] text-cocoa-900">
              {unit.street}
              <br />
              {unit.district}, {unit.city}
              {unit.reference && unit.reference !== unit.label && <span className="mt-1 block text-[0.875rem] text-ink-soft">{unit.reference}</span>}
            </dd>
          </div>
          <div>
            <dt className="text-[0.8125rem] font-semibold text-cocoa-500">Telefone</dt>
            <dd className="mt-1 whitespace-nowrap text-[1rem] font-semibold text-cocoa-900">{unit.phone}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-[0.8125rem] font-semibold text-cocoa-500">Funcionamento</dt>
            <dd className="mt-2">
              <table className="w-full text-[0.95rem]">
                <caption className="sr-only">Horários da loja {unit.name}</caption>
                <tbody>
                  {rows.map((r) => {
                    const isToday = r.weekdays.includes(today)
                    return (
                      <tr key={r.days} className={`border-b border-dashed border-cocoa-900/12 last:border-0 ${isToday ? 'text-cocoa-900' : 'text-ink-soft'}`}>
                        <th scope="row" className="py-2 pr-4 text-left font-medium">
                          {r.days}
                          {isToday && <span className="ml-2 rounded-full bg-peach-200 px-2 py-0.5 text-[0.75rem] font-semibold text-cocoa-800">hoje</span>}
                        </th>
                        <td className="tabular whitespace-nowrap py-2 text-right font-semibold">{r.hours}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </dd>
          </div>
        </dl>

        <div className="mt-auto flex flex-wrap gap-2">
          <a
            href={whatsappHref(unit.whatsapp, greetingFor(unit))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-cocoa-900 px-5 text-[0.92rem] font-semibold text-crumb transition hover:bg-cocoa-800 active:scale-[0.98]"
          >
            <WhatsappLogo size={18} weight="fill" aria-hidden /> WhatsApp
          </a>
          <a href={telHref(unit.phone)} className="inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[0.92rem] font-semibold text-cocoa-900 ring-1 ring-cocoa-900/20 transition hover:ring-cocoa-900/50">
            <Phone size={18} aria-hidden /> Ligar
          </a>
          <a
            href={mapsHref(unit.mapsQuery)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[0.92rem] font-semibold text-cocoa-900 ring-1 ring-cocoa-900/20 transition hover:ring-cocoa-900/50"
          >
            <MapPin size={18} aria-hidden /> Ver no mapa <ArrowUpRight size={14} weight="bold" aria-hidden />
          </a>
          <button
            type="button"
            onClick={() => {
              setPreferredUnit(unit.id)
              open()
            }}
            className="inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[0.92rem] font-semibold text-cherry-700 transition hover:bg-cherry-600/[0.07]"
          >
            <ShoppingBagOpen size={18} aria-hidden /> Pedir nesta loja
          </button>
        </div>
      </div>
    </div>
  )
}

export function Units() {
  const [active, setActive] = useState<Unit['id']>('anil')
  const unit = units.find((u) => u.id === active)!
  return (
    <section id="nossas-lojas" aria-labelledby="units-title" className="bg-vanilla-100">
      <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-28">
        <div className="reveal max-w-[40rem]">
          <h2 id="units-title" className="text-[clamp(2.1rem,4.2vw,3.5rem)] font-medium text-cocoa-900">
            Três lojas em São Luís
          </h2>
          <p className="mt-3 text-[1.05rem] text-ink-soft">Escolha a mais perto de você para retirar, ligar ou ver como chegar. Fechamos aos domingos.</p>
        </div>

        <div className="reveal mt-12 grid gap-4 lg:grid-cols-12">
          <div role="group" aria-label="Escolha a unidade" className="grid content-start gap-2 lg:col-span-4">
            {units.map((u) => (
              <button
                key={u.id}
                type="button"
                aria-pressed={active === u.id}
                aria-controls="unit-panel"
                onClick={() => setActive(u.id)}
                className={`flex min-h-[5.5rem] flex-col items-start justify-center gap-1 rounded-[1.5rem] px-6 py-4 text-left transition-all duration-500 ease-[var(--ease-spring)] ${
                  active === u.id ? 'bg-cocoa-900 text-crumb' : 'bg-crumb/60 text-cocoa-900 ring-1 ring-cocoa-900/[0.08] hover:bg-crumb'
                }`}
              >
                <span className="font-display text-[1.6rem] font-medium leading-tight">
                  {u.name}
                  {u.label && <span className={`ml-2 font-sans text-[0.8125rem] font-semibold ${active === u.id ? 'text-caramel-200' : 'text-cocoa-500'}`}>{u.label}</span>}
                </span>
                <OpenStatus unit={u} tone={active === u.id ? 'light' : 'dark'} />
              </button>
            ))}
          </div>
          <div id="unit-panel" aria-live="polite" className="lg:col-span-8">
            <UnitDetail key={unit.id} unit={unit} />
          </div>
        </div>
      </div>
    </section>
  )
}
