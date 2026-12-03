import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Product } from '../data/types'

/** Motivo do contato — define a mensagem pré-preenchida do WhatsApp. */
export type ContactIntent = 'geral' | 'torta' | 'encomenda'

interface UiContextValue {
  contactIntent: ContactIntent | null
  openContact: (intent?: ContactIntent) => void
  closeContact: () => void
  product: Product | null
  openProduct: (p: Product) => void
  closeProduct: () => void
  pieOpen: boolean
  openPie: () => void
  closePie: () => void
}

const UiContext = createContext<UiContextValue | null>(null)

export function UiProvider({ children }: { children: ReactNode }) {
  const [contactIntent, setContactIntent] = useState<ContactIntent | null>(null)
  const [product, setProduct] = useState<Product | null>(null)
  const [pieOpen, setPieOpen] = useState(false)
  const value = useMemo<UiContextValue>(
    () => ({
      contactIntent,
      openContact: (intent = 'geral') => setContactIntent(intent),
      closeContact: () => setContactIntent(null),
      product,
      openProduct: setProduct,
      closeProduct: () => setProduct(null),
      pieOpen,
      openPie: () => setPieOpen(true),
      closePie: () => setPieOpen(false),
    }),
    [contactIntent, product, pieOpen],
  )
  return <UiContext.Provider value={value}>{children}</UiContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useUi() {
  const ctx = useContext(UiContext)
  if (!ctx) throw new Error('useUi precisa estar dentro de <UiProvider>')
  return ctx
}
