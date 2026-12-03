import { X } from '@phosphor-icons/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * Painel modal acessível baseado em <dialog> nativo:
 * prende o foco, fecha com Esc e devolve o foco ao elemento de origem.
 */
export function Sheet({
  open,
  onClose,
  title,
  side = 'right',
  children,
  footer,
  labelledBy,
  wide = false,
  bodyId,
}: {
  open: boolean
  onClose: () => void
  title: ReactNode
  side?: 'right' | 'center'
  children: ReactNode
  footer?: ReactNode
  labelledBy: string
  wide?: boolean
  bodyId?: string
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      document.documentElement.style.overflow = 'hidden'
      const raf = requestAnimationFrame(() => setShown(true))
      return () => cancelAnimationFrame(raf)
    } else if (!open && d.open) {
      setShown(false)
      d.close()
      document.documentElement.style.overflow = ''
    }
  }, [open])

  useEffect(() => () => void (document.documentElement.style.overflow = ''), [])

  const panel =
    side === 'right'
      ? 'ml-auto h-[100dvh] max-h-[100dvh] w-full max-w-[30rem] sm:rounded-l-[2rem] data-[open=true]:translate-x-0 translate-x-8'
      : `m-auto max-h-[min(94dvh,56rem)] ${wide ? 'w-[min(100%-1rem,62rem)]' : 'w-[min(100%-1.5rem,44rem)]'} rounded-[2rem] data-[open=true]:translate-y-0 translate-y-6`

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
      className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-cocoa-950/50 backdrop:backdrop-blur-[2px] open:flex"
    >
      <div
        data-open={shown}
        className={`flex flex-col overflow-hidden bg-crumb text-ink opacity-0 shadow-[0_30px_80px_-30px_rgb(36_20_10/0.6)] transition-all duration-500 ease-[var(--ease-spring)] data-[open=true]:opacity-100 ${panel}`}
      >
        <header className="flex items-start justify-between gap-4 border-b border-cocoa-900/10 px-6 pb-4 pt-6">
          <div id={labelledBy} className="min-w-0">
            {title}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-11 shrink-0 place-items-center rounded-full text-cocoa-900 ring-1 ring-cocoa-900/15 transition hover:bg-cocoa-900/5"
            aria-label="Fechar"
          >
            <X size={20} weight="bold" />
          </button>
        </header>
        <div id={bodyId} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">{children}</div>
        {footer && <footer className="border-t border-cocoa-900/10 bg-vanilla-50 px-6 py-5">{footer}</footer>}
      </div>
    </dialog>
  )
}
