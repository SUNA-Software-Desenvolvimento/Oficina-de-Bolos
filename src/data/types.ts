/**
 * Modelo de dados da Oficina de Bolos.
 *
 * Estes tipos são o contrato entre a interface e a futura API/painel administrativo
 * (Fase 5). Hoje os dados vêm de arquivos locais em src/data; amanhã virão de um
 * endpoint com o mesmo formato, sem precisar mudar os componentes.
 */

/** Origem de cada dado, para nunca confundir informação real com exemplo. */
export type DataSource = 'real' | 'demo'

export type CategoryId = 'bolos' | 'tortas' | 'doces' | 'salgados' | 'bebidas'

export interface Category {
  id: CategoryId
  name: string
  /** Frase curta usada no card da categoria. */
  tagline: string
  /** Ilustração provisória até existirem fotos reais. */
  art: ArtKind
  image?: string
  /** Aparece no bento da página inicial. */
  showOnHome: boolean
}

/** Ilustrações vetoriais provisórias (substituídas por `image` quando houver foto). */
export type ArtKind =
  | 'cake-chocolate'
  | 'cake-vanilla'
  | 'slice-classic'
  | 'slice-chocolate'
  | 'sweets-brigadeiro'
  | 'sweets-mixed'
  | 'savory-coxinha'
  | 'savory-empada'
  | 'savory-risole'
  | 'savory-quibe'
  | 'savory-croissant'
  | 'drink-hot'
  | 'drink-cold'
  | 'drink-juice'

export interface PriceOption {
  id: string
  label: string
  /** Preço em centavos. `null` = preço ainda não cadastrado. */
  priceCents: number | null
}

export interface Product {
  id: string
  category: CategoryId
  /** Subgrupo do cardápio (ex.: "Fritos", "Empadas", "Quentes"). */
  group?: string
  name: string
  description: string
  /** Sabores à escolha (um por item). Quando existe, o cliente precisa escolher. */
  flavors?: string[]
  /** Tamanhos ou variações. Um produto sem variações tem uma única opção. */
  options: PriceOption[]
  addons?: PriceOption[]
  available: boolean
  /** Exibir na seção "Mais pedidos". */
  featured: boolean
  art: ArtKind
  image?: string
  /** Avisos comerciais exibidos nos detalhes (antecedência, sinal, peso aproximado…). */
  notices?: string[]
  /** Antecedência mínima da encomenda, em horas. */
  leadTimeHours?: number
  /** Preço aproximado (ex.: tortas vendidas por kg conforme a etiqueta). */
  approximatePrice?: boolean
  source: DataSource
}

export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6 // 0 = domingo

/** Faixa de funcionamento em minutos desde 00:00 (ex.: 9h = 540). */
export interface OpeningWindow {
  open: number
  close: number
}

export interface Unit {
  id: 'anil' | 'cohama' | 'renascenca'
  name: string
  label?: string
  street: string
  district: string
  city: string
  /** Texto de referência exibido abaixo do endereço. */
  reference?: string
  phone: string
  /** Número de WhatsApp desta unidade (somente dígitos, com DDI). */
  whatsapp: string
  /** `false` enquanto a empresa não confirmar o WhatsApp próprio da unidade. */
  whatsappConfirmed: boolean
  /** Funcionamento por dia da semana; dia ausente = fechado. */
  hours: Partial<Record<Weekday, OpeningWindow[]>>
  mapsQuery: string
  source: DataSource
}

/**
 * Configurador "Monte sua torta" (Fase 3) — torta clássica.
 * As opções e regras vêm do cardápio oficial (dezembro/2026).
 */
export type PieStepId = 'weight' | 'dough' | 'topping' | 'fillings' | 'decor-side' | 'decor-top' | 'decor-extra' | 'notes'

export interface PieOption {
  id: string
  label: string
  /** Preço em centavos (só na etapa de peso). Demais escolhas não alteram o preço. */
  priceCents?: number
  weightKg?: number
  servings?: number
  /** Sugestões de combinação ("vai bem com"). */
  pairsWith?: string[]
  /** Só pode ser escolhida se a etapa indicada tiver uma destas opções. */
  requires?: { step: PieStepId; optionIds: string[] }
  /** Variações da própria opção (ex.: chocolate branco ou preto). */
  variants?: string[]
  note?: string
}

export interface PieBuilderStep {
  id: PieStepId
  title: string
  description?: string
  required: boolean
  minChoices: number
  maxChoices: number
  options: PieOption[]
}

export interface PieBuilderConfig {
  name: string
  pricePerKgCents: number
  steps: PieBuilderStep[]
  notices: string[]
}

/** Status oficiais do pedido (Fase 4 — dependem de backend). */
export type OrderStatus =
  | 'recebido'
  | 'aguardando_confirmacao'
  | 'confirmado'
  | 'em_preparacao'
  | 'pronto_para_retirada'
  | 'saiu_para_entrega'
  | 'concluido'
  | 'cancelado'
