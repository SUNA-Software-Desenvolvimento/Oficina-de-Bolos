import { CheckCircle, WhatsappLogo } from '@phosphor-icons/react'
import { useCart } from '../../store/cart'
import { useUi } from '../../store/ui'

/** Botão flutuante do WhatsApp + aviso discreto de item adicionado. */
export function Floating() {
  const { openContact } = useUi()
  const { lastAdded, open } = useCart()
  return (
    <>
      <button
        type="button"
        onClick={() => openContact('geral')}
        className="fixed bottom-5 right-5 z-30 grid size-14 place-items-center rounded-full bg-cocoa-900 text-crumb shadow-[0_18px_40px_-14px_rgb(36_20_10/0.7)] ring-4 ring-vanilla-50 transition-all duration-500 ease-[var(--ease-spring)] hover:scale-105 hover:bg-cocoa-800 active:scale-95"
        aria-label="Falar com uma loja pelo WhatsApp"
      >
        <WhatsappLogo size={28} weight="fill" />
      </button>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-5 z-30 flex justify-center px-20">
        {lastAdded && (
          <button
            type="button"
            onClick={open}
            className="pointer-events-auto inline-flex min-h-11 items-center gap-2 rounded-full bg-crumb px-5 py-2 text-[0.9rem] font-semibold text-cocoa-900 shadow-[0_18px_40px_-18px_rgb(36_20_10/0.6)] ring-1 ring-cocoa-900/10"
          >
            <CheckCircle size={20} weight="fill" className="text-[#6E8B3D]" aria-hidden />
            {lastAdded} adicionado · ver pedido
          </button>
        )}
      </div>
    </>
  )
}
