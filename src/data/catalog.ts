import type { Category, PieBuilderConfig, PriceOption, Product } from './types'

/**
 * Cardápio oficial da Oficina de Bolos (enviado em 03/12/2026).
 * Correções de digitação aplicadas: "Golaba" → Goiaba, "Macarujá" → Maracujá,
 * "Dell Vale" → Del Valle.
 */

export const categories: Category[] = [
  { id: 'bolos', name: 'Bolos', tagline: 'Massas fofinhas de receita de família', art: 'cake-chocolate', showOnHome: true },
  { id: 'tortas', name: 'Tortas', tagline: 'Clássicas para montar e especiais por encomenda', art: 'slice-classic', showOnHome: true },
  { id: 'doces', name: 'Doces', tagline: 'Fatias de torta e docinhos de festa', art: 'sweets-brigadeiro', showOnHome: true },
  { id: 'salgados', name: 'Salgados', tagline: 'Fritos, assados e empadas', art: 'savory-coxinha', showOnHome: true },
  { id: 'bebidas', name: 'Bebidas', tagline: 'Cafés, frozen, sucos e refrigerantes', art: 'drink-hot', showOnHome: false },
]

const real = 'real' as const
const brl = (reais: number) => Math.round(reais * 100)
const unit = (reais: number): PriceOption[] => [{ id: 'un', label: 'Unidade', priceCents: brl(reais) }]
const slug = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

/* ---------------------------------------------------------------- Tortas */

/** Tabela de peso da torta clássica (R$ 85/kg). */
export const CLASSIC_WEIGHTS = [
  { kg: 1.6, servings: 10, reais: 136 },
  { kg: 2.2, servings: 15, reais: 187 },
  { kg: 3.2, servings: 25, reais: 272 },
  { kg: 4.0, servings: 35, reais: 340 },
  { kg: 5.0, servings: 45, reais: 425 },
  { kg: 6.0, servings: 55, reais: 510 },
]

const kgLabel = (kg: number) => `${kg.toLocaleString('pt-BR', { minimumFractionDigits: 1 })} kg`

const WEIGHT_NOTICE =
  'Valores de referência. Por ser artesanal, cada torta pode ter peso diferente, e o valor final segue o peso da etiqueta.'

export const SPECIAL_PIE_NOTICES = [
  'Encomenda com até 48h de antecedência, sujeita a disponibilidade.',
  'É cobrado sinal de 50% do valor. O sinal não é devolvido em caso de desistência.',
  'É considerada desistência a encomenda não retirada até as 13h do dia seguinte à data do pedido. Depois desse prazo, a torta volta para a venda.',
  WEIGHT_NOTICE,
]

const tortas: Product[] = [
  {
    id: 'torta-classica',
    category: 'tortas',
    group: 'Tortas clássicas',
    name: 'Torta clássica',
    description: 'Monte do seu jeito: massa branca ou de chocolate, cobertura de brigadeiro, um ou dois recheios e decoração. R$ 85/kg.',
    options: CLASSIC_WEIGHTS.map((w) => ({
      id: `${w.kg}kg`,
      label: `${kgLabel(w.kg)} · ${w.servings} pessoas`,
      priceCents: brl(w.reais),
    })),
    available: true,
    featured: true,
    art: 'slice-classic',
    approximatePrice: true,
    notices: [WEIGHT_NOTICE],
    source: real,
  },
  {
    id: 'torta-especial',
    category: 'tortas',
    group: 'Tortas especiais',
    name: 'Torta especial',
    description: 'Sabores exclusivos por encomenda. R$ 100/kg.',
    flavors: [
      'Alpino',
      'Brigadeiro',
      'Bombom',
      'Café com leite Ninho',
      'Doce de leite com café e chocolate',
      'Kit Kat',
      'Negresco',
      'Ninho',
      'Ninho com chocolate',
    ],
    // ATENÇÃO: o cardápio informa só o preço por kg das especiais. Os pesos abaixo
    // seguem a tabela das clássicas a R$ 100/kg — confirmar com a Oficina.
    options: CLASSIC_WEIGHTS.map((w) => ({
      id: `${w.kg}kg`,
      label: `${kgLabel(w.kg)} · ${w.servings} pessoas`,
      priceCents: Math.round(w.kg * 10000),
    })),
    available: true,
    featured: true,
    art: 'slice-chocolate',
    approximatePrice: true,
    leadTimeHours: 48,
    notices: SPECIAL_PIE_NOTICES,
    source: real,
  },
]

/* ---------------------------------------------------------------- Doces */

const doces: Product[] = [
  {
    id: 'fatia-torta-classica',
    category: 'doces',
    group: 'Fatias',
    name: 'Fatia de torta clássica',
    description: 'Uma fatia da torta clássica do dia.',
    options: unit(15),
    available: true,
    featured: false,
    art: 'slice-classic',
    source: real,
  },
  {
    id: 'fatia-torta-especial',
    category: 'doces',
    group: 'Fatias',
    name: 'Fatia de torta especial',
    description: 'Uma fatia da torta especial do dia.',
    options: unit(18),
    available: true,
    featured: true,
    art: 'slice-chocolate',
    source: real,
  },
  {
    id: 'docinho',
    category: 'doces',
    group: 'Docinhos',
    name: 'Docinho',
    description: 'Docinhos de festa. Os sabores variam: confira os disponíveis com a loja.',
    options: unit(4),
    available: true,
    featured: true,
    art: 'sweets-mixed',
    source: real,
  },
]

/* ---------------------------------------------------------------- Salgados */

const salgado = (group: string, name: string, reais: number, art: Product['art'], description: string, featured = false): Product => ({
  id: slug(`${group === 'Empadas' ? 'empada ' : ''}${name}`),
  category: 'salgados',
  group,
  name: group === 'Empadas' ? `Empada de ${name.charAt(0).toLowerCase()}${name.slice(1)}` : name,
  description,
  options: unit(reais),
  available: true,
  featured,
  art,
  source: real,
})

const salgados: Product[] = [
  salgado('Fritos', 'Coxinha', 11, 'savory-coxinha', 'Salgado frito.', true),
  salgado('Fritos', 'Coxinha cremosa com requeijão', 12, 'savory-coxinha', 'Salgado frito.', true),
  salgado('Fritos', 'Quibe', 11, 'savory-quibe', 'Salgado frito.'),
  salgado('Fritos', 'Risole de carne', 11, 'savory-risole', 'Salgado frito.'),
  salgado('Fritos', 'Risole de carne de sol', 12, 'savory-risole', 'Salgado frito.'),
  salgado('Fritos', 'Risole de camarão', 13, 'savory-risole', 'Salgado frito.', true),
  salgado('Assados', 'Folheado', 10, 'savory-croissant', 'Salgado assado.'),
  salgado('Assados', 'Croissant com queijo', 10, 'savory-croissant', 'Salgado assado.', true),
  salgado('Assados', 'Baguete com presunto e cream cheese', 13.5, 'savory-croissant', 'Salgado assado.'),
  salgado('Assados', 'Cartucho de carne de sol', 14, 'savory-croissant', 'Salgado assado.'),
  salgado('Assados', 'Cartucho de camarão', 14, 'savory-croissant', 'Salgado assado.'),
  salgado('Empadas', 'Frango', 11.5, 'savory-empada', 'Empada de massa amanteigada.'),
  salgado('Empadas', 'Carne de sol', 12, 'savory-empada', 'Empada de massa amanteigada.'),
  salgado('Empadas', 'Camarão', 12.5, 'savory-empada', 'Empada de massa amanteigada.', true),
  salgado('Empadas', 'Palmito', 10, 'savory-empada', 'Empada de massa amanteigada.'),
  salgado('Empadas', 'Bacalhau', 12, 'savory-empada', 'Empada de massa amanteigada.'),
  salgado('Empadas', 'Lombo suíno com bacon e requeijão', 12, 'savory-empada', 'Empada de massa amanteigada.'),
]

/* ---------------------------------------------------------------- Bebidas */

const bebida = (group: string, name: string, reais: number, art: Product['art']): Product => ({
  id: slug(name),
  category: 'bebidas',
  group,
  name,
  description: group,
  options: unit(reais),
  available: true,
  featured: false,
  art,
  source: real,
})

const bebidas: Product[] = [
  bebida('Quentes', 'Chocolate quente', 11.8, 'drink-hot'),
  bebida('Quentes', 'Cappuccino', 11.2, 'drink-hot'),
  bebida('Quentes', 'Cappuccino com avelã', 12.8, 'drink-hot'),
  bebida('Quentes', 'Cappuccino trufado', 12.8, 'drink-hot'),
  bebida('Quentes', 'Café espresso', 6, 'drink-hot'),
  bebida('Quentes', 'Café espresso americano', 6, 'drink-hot'),
  bebida('Quentes', 'Café espresso duplo', 8, 'drink-hot'),
  bebida('Quentes', 'Café com leite', 9.4, 'drink-hot'),
  bebida('Geladas', 'Frozen cappuccino', 18, 'drink-cold'),
  bebida('Geladas', 'Frozen chocolate', 18, 'drink-cold'),
  bebida('Bebidas', 'Água mineral', 4, 'drink-cold'),
  bebida('Bebidas', 'Refrigerante lata', 7.5, 'drink-cold'),
  bebida('Bebidas', 'Refrigerante 600 ml', 9.5, 'drink-cold'),
  bebida('Bebidas', 'Refrigerante 1 L', 12, 'drink-cold'),
  bebida('Bebidas', 'H2OH 500 ml', 9, 'drink-cold'),
  bebida('Bebidas', 'Suco Del Valle', 8.5, 'drink-juice'),
  bebida('Bebidas', 'Chá Matte Leão', 7.5, 'drink-cold'),
  bebida('Bebidas', 'Suco de laranja 300 ml', 13, 'drink-juice'),
  {
    id: 'suco-de-fruta',
    category: 'bebidas',
    group: 'Sucos',
    name: 'Suco de fruta',
    description: 'Suco natural, com ou sem leite.',
    flavors: ['Abacaxi', 'Abacaxi com hortelã', 'Acerola', 'Caju', 'Goiaba'],
    options: [
      { id: 'sem-leite', label: 'Sem leite', priceCents: brl(10) },
      { id: 'com-leite', label: 'Com leite', priceCents: brl(11.5) },
    ],
    available: true,
    featured: false,
    art: 'drink-juice',
    source: real,
  },
  {
    id: 'suco-de-fruta-regional',
    category: 'bebidas',
    group: 'Sucos',
    name: 'Suco de fruta regional',
    description: 'Suco natural de frutas regionais, com ou sem leite.',
    flavors: ['Bacuri', 'Cajá', 'Cupuaçu', 'Maracujá'],
    options: [
      { id: 'sem-leite', label: 'Sem leite', priceCents: brl(11) },
      { id: 'com-leite', label: 'Com leite', priceCents: brl(12) },
    ],
    available: true,
    featured: false,
    art: 'drink-juice',
    source: real,
  },
]

export const products: Product[] = [...tortas, ...doces, ...salgados, ...bebidas]

/* ---------------------------------------------------------------- Monte sua torta */

const FILLINGS = [
  'Ameixa',
  'Coco',
  'Cupuaçu',
  'Baba de moça',
  'Castanha do Pará',
  'Castanha de caju',
  'Chocolate preto',
  'Chocolate branco',
  'Café',
  'Ninho',
  'Doce de leite',
  'Romeu e julieta',
]

/**
 * Torta clássica personalizada: regras do cardápio oficial.
 * Só o peso define o preço (R$ 85/kg). Cobertura de brigadeiro branco exige massa branca.
 * Decoração lateral e superior: uma opção de cada (confirmar se a loja aceita mais).
 */
export const pieBuilder: PieBuilderConfig = {
  name: 'Torta clássica personalizada',
  pricePerKgCents: 8500,
  steps: [
    {
      id: 'weight',
      title: 'Peso',
      description: 'Use a tabela como referência para o número de pessoas.',
      required: true,
      minChoices: 1,
      maxChoices: 1,
      options: CLASSIC_WEIGHTS.map((w) => ({
        id: `${w.kg}kg`,
        label: kgLabel(w.kg),
        weightKg: w.kg,
        servings: w.servings,
        priceCents: brl(w.reais),
      })),
    },
    {
      id: 'dough',
      title: 'Massa',
      required: true,
      minChoices: 1,
      maxChoices: 1,
      options: [
        { id: 'branca', label: 'Branca', pairsWith: ['Baba de moça', 'Castanha do Pará', 'Castanha de caju', 'Ameixa', 'Doce de leite', 'Romeu e julieta'] },
        { id: 'chocolate', label: 'Chocolate', pairsWith: ['Chocolate preto', 'Chocolate branco', 'Coco', 'Doce de leite', 'Café', 'Ninho'] },
      ],
    },
    {
      id: 'topping',
      title: 'Cobertura',
      required: true,
      minChoices: 1,
      maxChoices: 1,
      options: [
        { id: 'brigadeiro-branco', label: 'Brigadeiro branco', requires: { step: 'dough', optionIds: ['branca'] }, note: 'Acompanha a massa branca' },
        { id: 'brigadeiro-preto', label: 'Brigadeiro preto', note: 'Acompanha as duas massas' },
      ],
    },
    {
      id: 'fillings',
      title: 'Recheios',
      description: 'Escolha de 1 a 2 sabores.',
      required: true,
      minChoices: 1,
      maxChoices: 2,
      options: FILLINGS.map((f) => ({ id: slug(f), label: f })),
    },
    {
      id: 'decor-side',
      title: 'Decoração lateral',
      required: true,
      minChoices: 1,
      maxChoices: 1,
      options: [
        { id: 'granulado', label: 'Granulado' },
        { id: 'granulado-colorido', label: 'Granulado colorido', note: 'Cores sujeitas a disponibilidade' },
        { id: 'chocopower', label: 'Chocopower', note: 'Bolinhas crocantes pretas e brancas' },
        { id: 'bolinhas-pretas', label: 'Bolinhas pretas' },
        { id: 'bolinhas-brancas', label: 'Bolinhas brancas' },
        { id: 'bolinhas-coloridas', label: 'Bolinhas coloridas' },
        { id: 'castanha-de-caju-granulada', label: 'Castanha de caju granulada' },
        { id: 'negresco', label: 'Negresco' },
      ],
    },
    {
      id: 'decor-top',
      title: 'Decoração superior',
      required: true,
      minChoices: 1,
      maxChoices: 1,
      options: [
        { id: 'raspas', label: 'Raspas de chocolate', variants: ['Chocolate branco', 'Chocolate preto'] },
        { id: 'gotas', label: 'Gotas de chocolate', variants: ['Chocolate branco', 'Chocolate preto'] },
        { id: 'bico', label: 'Decoração em bico', variants: ['Rosas', 'Pitangas'] },
      ],
    },
    {
      id: 'decor-extra',
      title: 'Opcionais',
      description: 'Sem custo extra.',
      required: false,
      minChoices: 0,
      maxChoices: 2,
      options: [
        { id: 'fios-de-ovos', label: 'Fios de ovos' },
        { id: 'cerejas', label: 'Cerejas' },
      ],
    },
    { id: 'notes', title: 'Observações', required: false, minChoices: 0, maxChoices: 0, options: [] },
  ],
  notices: [
    WEIGHT_NOTICE,
    'Você pode pedir a decoração de uma torta especial na sua torta clássica, cobrada a R$ 85/kg. Encomendas com decoração especial exigem sinal de 50%, que não é devolvido em caso de desistência.',
  ],
}

/** Etapas exibidas na chamada da página inicial (sem observações). */
export const pieBuilderSteps = pieBuilder.steps

export const featuredProducts = products.filter((p) => p.featured)
export const getCategory = (id: Category['id']) => categories.find((c) => c.id === id)!
export const productsByCategory = (id: Category['id']) => products.filter((p) => p.category === id)
