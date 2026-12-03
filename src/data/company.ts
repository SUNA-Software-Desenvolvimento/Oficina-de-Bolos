/** Dados institucionais reais, coletados do site atual (oficinadebolos.com) e do briefing. */
export const company = {
  name: 'Oficina de Bolos',
  tagline: 'Doces e Salgados · Desde 2003',
  foundedYear: 2003,
  city: 'São Luís – MA',
  legalName: 'A. S. Arrivabene Comércio',
  cnpj: '05.312.364/0001-20',
  headOfficeZip: '65045-180',
  /** WhatsApp geral publicado no site atual (não vinculado a uma unidade). */
  whatsappGeneral: '5598987916289',
  /** Canais de pedido em uso hoje — mantidos durante a transição. */
  legacyOrdering: {
    web: 'https://pedidooficinadebolos.ccmpedidoonline.com.br',
    android: 'https://play.google.com/store/apps/details?id=com.oficinadebolos.ccmpedidoonline',
    ios: 'https://apps.apple.com/br/app/oficina-de-bolos/id1553055719',
  },
  /** Redes sociais: o site atual não publica nenhum endereço. Preencher quando a empresa informar. */
  social: [] as { label: string; url: string }[],
} as const
