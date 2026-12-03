import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from 'react'
import type { Product, Unit } from '../data/types'

export interface CartLine {
  key: string
  productId: string
  name: string
  optionId: string
  optionLabel: string
  unitPriceCents: number | null
  quantity: number
  note: string
  demo: boolean
  /** Sabor escolhido, quando o produto tem sabores. */
  flavor?: string
  /** Detalhes de uma personalização (ex.: torta montada). */
  details?: string[]
  /** Preço aproximado (vendido por peso). */
  approximate?: boolean
}

type Action =
  | { type: 'add'; product: Product; optionId: string; quantity?: number; flavor?: string }
  | { type: 'addCustom'; line: Omit<CartLine, 'key'> }
  | { type: 'qty'; key: string; quantity: number }
  | { type: 'note'; key: string; note: string }
  | { type: 'remove'; key: string }
  | { type: 'clear' }

const STORAGE_KEY = 'oficina:carrinho:v2'

function reducer(state: CartLine[], a: Action): CartLine[] {
  switch (a.type) {
    case 'add': {
      const opt = a.product.options.find((o) => o.id === a.optionId) ?? a.product.options[0]
      const key = `${a.product.id}:${opt.id}${a.flavor ? `:${a.flavor}` : ''}`
      const existing = state.find((l) => l.key === key)
      if (existing) return state.map((l) => (l.key === key ? { ...l, quantity: l.quantity + (a.quantity ?? 1) } : l))
      return [
        ...state,
        {
          key,
          productId: a.product.id,
          name: a.product.name,
          optionId: opt.id,
          optionLabel: opt.label,
          unitPriceCents: opt.priceCents,
          quantity: a.quantity ?? 1,
          note: '',
          demo: a.product.source === 'demo',
          flavor: a.flavor,
          approximate: a.product.approximatePrice,
        },
      ]
    }
    case 'addCustom':
      return [...state, { ...a.line, key: `custom:${Date.now().toString(36)}` }]
    case 'qty':
      return a.quantity <= 0 ? state.filter((l) => l.key !== a.key) : state.map((l) => (l.key === a.key ? { ...l, quantity: a.quantity } : l))
    case 'note':
      return state.map((l) => (l.key === a.key ? { ...l, note: a.note } : l))
    case 'remove':
      return state.filter((l) => l.key !== a.key)
    case 'clear':
      return []
  }
}

function load(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as CartLine[]) : []
  } catch {
    return []
  }
}

interface CartContextValue {
  lines: CartLine[]
  count: number
  isOpen: boolean
  open: () => void
  close: () => void
  add: (product: Product, optionId: string, quantity?: number, flavor?: string) => void
  addCustom: (line: Omit<CartLine, 'key'>) => void
  setQuantity: (key: string, quantity: number) => void
  setNote: (key: string, note: string) => void
  remove: (key: string) => void
  clear: () => void
  preferredUnit: Unit['id'] | null
  setPreferredUnit: (id: Unit['id']) => void
  /** Último item adicionado, para o aviso discreto de confirmação. */
  lastAdded: string | null
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, dispatch] = useReducer(reducer, undefined, load)
  const [isOpen, setOpen] = useState(false)
  const [preferredUnit, setPreferredUnit] = useState<Unit['id'] | null>(null)
  const [lastAdded, setLastAdded] = useState<string | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      /* armazenamento indisponível: o carrinho segue só na memória */
    }
  }, [lines])

  useEffect(() => {
    if (!lastAdded) return
    const t = window.setTimeout(() => setLastAdded(null), 2600)
    return () => window.clearTimeout(t)
  }, [lastAdded])

  const add = useCallback((product: Product, optionId: string, quantity?: number, flavor?: string) => {
    dispatch({ type: 'add', product, optionId, quantity, flavor })
    setLastAdded(flavor ? `${product.name} (${flavor})` : product.name)
  }, [])

  const addCustom = useCallback((line: Omit<CartLine, 'key'>) => {
    dispatch({ type: 'addCustom', line })
    setLastAdded(line.name)
  }, [])

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count: lines.reduce((s, l) => s + l.quantity, 0),
      isOpen,
      open: () => setOpen(true),
      close: () => setOpen(false),
      add,
      addCustom,
      setQuantity: (key, quantity) => dispatch({ type: 'qty', key, quantity }),
      setNote: (key, note) => dispatch({ type: 'note', key, note }),
      remove: (key) => dispatch({ type: 'remove', key }),
      clear: () => dispatch({ type: 'clear' }),
      preferredUnit,
      setPreferredUnit,
      lastAdded,
    }),
    [lines, isOpen, add, addCustom, preferredUnit, lastAdded],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart precisa estar dentro de <CartProvider>')
  return ctx
}
