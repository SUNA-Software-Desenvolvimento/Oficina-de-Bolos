const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export const formatPrice = (cents: number | null) => (cents == null ? 'Preço a confirmar' : brl.format(cents / 100))

export const telHref = (phone: string) => `tel:+55${phone.replace(/\D/g, '')}`

export const mapsHref = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
