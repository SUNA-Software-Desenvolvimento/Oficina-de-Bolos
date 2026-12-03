import { ArrowUpRight, Phone, WhatsappLogo } from '@phosphor-icons/react'
import { units } from '../../data/units'
import type { Unit } from '../../data/types'
import { telHref } from '../../lib/format'
import { whatsappHref } from '../../lib/whatsapp'
import { useUi, type ContactIntent } from '../../store/ui'
import { Sheet } from '../ui/Sheet'
import { OpenStatus } from '../units/OpenStatus'

const messages: Record<ContactIntent, (u: Unit) => string> = {
  geral: (u) => `Olá! Vim pelo site da Oficina de Bolos e gostaria de falar com a loja ${u.name}.`,
  torta: (u) => `Olá, loja ${u.name}! Vim pelo site e quero montar uma torta personalizada. Podem me passar as opções de tamanho, massa, recheio e cobertura?`,
  encomenda: (u) => `Olá, loja ${u.name}! Vim pelo site e gostaria de fazer uma encomenda.`,
}

const titles: Record<ContactIntent, string> = {
  geral: 'Falar com uma loja',
  torta: 'Montar sua torta com a gente',
  encomenda: 'Fazer uma encomenda',
}

export function ContactDialog() {
  const { contactIntent, closeContact } = useUi()
  const intent = contactIntent ?? 'geral'
  return (
    <Sheet
      open={contactIntent !== null}
      onClose={closeContact}
      side="center"
      labelledBy="contact-title"
      title={
        <>
          <h2 className="text-[1.75rem] font-medium text-cocoa-900">{titles[intent]}</h2>
          <p className="mt-1 text-[0.95rem] text-ink-soft">Escolha a loja. A conversa abre no WhatsApp com a mensagem pronta.</p>
        </>
      }
    >
      <ul className="grid gap-3">
        {units.map((u) => (
          <li key={u.id} className="shell">
            <div className="core flex flex-col gap-4 bg-crumb p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="font-display text-[1.35rem] font-medium text-cocoa-900">
                  {u.name}
                  {u.label && <span className="ml-2 font-sans text-[0.8125rem] font-semibold text-cocoa-500">{u.label}</span>}
                </p>
                <OpenStatus unit={u} />
                <p className="mt-1 text-[0.8125rem] text-ink-soft">
                  Telefone: <span className="whitespace-nowrap font-semibold text-cocoa-900">{u.phone}</span>
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <a
                  href={telHref(u.phone)}
                  className="grid size-11 place-items-center rounded-full text-cocoa-900 ring-1 ring-cocoa-900/20 transition hover:bg-cocoa-900/5"
                  aria-label={`Ligar para a loja ${u.name}, ${u.phone}`}
                >
                  <Phone size={18} />
                </a>
                <a
                  href={whatsappHref(u.whatsapp, messages[intent](u))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-cocoa-900 py-1.5 pl-4 pr-1.5 text-[0.9rem] font-semibold text-crumb transition hover:bg-cocoa-800 active:scale-[0.98]"
                >
                  <WhatsappLogo size={18} weight="fill" aria-hidden />
                  WhatsApp
                  <span className="grid size-8 place-items-center rounded-full bg-crumb/15 transition-transform duration-500 ease-[var(--ease-spring)] group-hover:translate-x-0.5 group-hover:-translate-y-px">
                    <ArrowUpRight size={14} weight="bold" aria-hidden />
                  </span>
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[0.8125rem] text-ink-soft">
        Por enquanto, as três lojas usam o WhatsApp geral publicado no site atual (98 98791-6289), e a mensagem já informa a unidade. Quando cada loja tiver um número próprio, basta atualizar o cadastro.
      </p>
    </Sheet>
  )
}
