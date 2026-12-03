import type { Unit } from '../data/types'
import type { CartLine } from '../store/cart'
import { formatPrice } from './format'

export const whatsappHref = (phone: string, text?: string) =>
  `https://wa.me/${phone.replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const greetingFor = (unit: Unit) =>
  `Olá! Vim pelo site da Oficina de Bolos e gostaria de falar com a loja ${unit.name}.`

export interface OrderDraft {
  unit: Unit
  customerName: string
  fulfillment: 'retirada' | 'entrega'
  notes: string
  lines: CartLine[]
}

/**
 * Monta a mensagem do pedido para o WhatsApp da unidade escolhida.
 * O cliente não precisa reescrever nada: itens, tamanhos, quantidades e observações
 * vão no texto. Isto NÃO registra o pedido em fila — a confirmação é feita pela loja.
 */
export function buildOrderMessage(d: OrderDraft): string {
  const lines = d.lines.map((l) => {
    const price = l.unitPriceCents == null ? 'preço a confirmar' : formatPrice(l.unitPriceCents * l.quantity)
    const approx = l.approximate && l.unitPriceCents != null ? ' (aprox.)' : ''
    const flavor = l.flavor ? ` sabor ${l.flavor}` : ''
    const details = (l.details ?? []).map((d) => `\n   ${d}`).join('')
    return `• ${l.quantity}× ${l.name}${flavor} (${l.optionLabel}) — ${price}${approx}${details}${l.note ? `\n   Obs.: ${l.note}` : ''}`
  })
  const known = d.lines.filter((l) => l.unitPriceCents != null)
  const subtotal = known.reduce((s, l) => s + (l.unitPriceCents ?? 0) * l.quantity, 0)
  const hasUnknown = known.length !== d.lines.length

  return [
    `Olá, Oficina de Bolos ${d.unit.name}! Gostaria de fazer um pedido:`,
    '',
    ...lines,
    '',
    known.length
      ? `Subtotal${hasUnknown ? ' parcial' : ''}${d.lines.some((l) => l.approximate) ? ' aproximado' : ''}: ${formatPrice(subtotal)}`
      : 'Valores: a confirmar com a loja',
    `Forma: ${d.fulfillment === 'retirada' ? `retirada na loja ${d.unit.name}` : 'entrega (vou enviar o endereço)'}`,
    d.customerName.trim() ? `Nome: ${d.customerName.trim()}` : null,
    d.notes.trim() ? `Observações: ${d.notes.trim()}` : null,
    d.lines.some((l) => l.productId === 'torta-especial')
      ? 'Sei que a torta especial precisa de 48h de antecedência e sinal de 50%.'
      : null,
    '',
    'Pedido montado pelo site. Aguardo a confirmação da loja.',
  ]
    .filter((x): x is string => x !== null)
    .join('\n')
}
