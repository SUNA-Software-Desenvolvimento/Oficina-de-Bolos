import { company } from './company'
import type { Unit } from './types'

const h = (hours: number, minutes = 0) => hours * 60 + minutes

/**
 * Unidades reais. Horários conforme a página de contato do site atual
 * (confirmado pelo cliente para Cohama e Renascença: sábado 9h–18h).
 * Nenhuma unidade abre aos domingos.
 *
 * WhatsApp: o site atual publica apenas um número geral. Até a empresa informar
 * o número de cada loja, todas apontam para ele e a mensagem identifica a unidade.
 */
export const units: Unit[] = [
  {
    id: 'anil',
    name: 'Anil',
    label: 'Matriz',
    street: 'Avenida Casemiro Júnior, 313',
    district: 'Anil',
    city: 'São Luís – MA',
    phone: '(98) 3245-7457',
    whatsapp: company.whatsappGeneral,
    whatsappConfirmed: false,
    hours: {
      1: [{ open: h(9), close: h(19) }],
      2: [{ open: h(9), close: h(19) }],
      3: [{ open: h(9), close: h(19) }],
      4: [{ open: h(9), close: h(19) }],
      5: [{ open: h(9), close: h(19) }],
      6: [
        { open: h(9), close: h(12) },
        { open: h(15), close: h(18) },
      ],
    },
    mapsQuery: 'Oficina de Bolos, Avenida Casemiro Júnior 313, Anil, São Luís - MA',
    source: 'real',
  },
  {
    id: 'cohama',
    name: 'Cohama',
    street: 'Rua Euclides Farias',
    district: 'Cohama',
    city: 'São Luís – MA',
    reference: 'Em frente ao MAC Center',
    phone: '(98) 3301-3661',
    whatsapp: company.whatsappGeneral,
    whatsappConfirmed: false,
    hours: {
      1: [{ open: h(10), close: h(19) }],
      2: [{ open: h(10), close: h(19) }],
      3: [{ open: h(10), close: h(19) }],
      4: [{ open: h(10), close: h(19) }],
      5: [{ open: h(10), close: h(19) }],
      6: [{ open: h(9), close: h(18) }],
    },
    mapsQuery: 'Oficina de Bolos, Rua Euclides Farias, Cohama, São Luís - MA',
    source: 'real',
  },
  {
    id: 'renascenca',
    name: 'Renascença',
    label: 'Marcus Center',
    street: 'Avenida Coronel Colares Moreira, 1000',
    district: 'Renascença II',
    city: 'São Luís – MA',
    reference: 'Marcus Center',
    phone: '(98) 98403-6422',
    whatsapp: company.whatsappGeneral,
    whatsappConfirmed: false,
    hours: {
      1: [{ open: h(10), close: h(19) }],
      2: [{ open: h(10), close: h(19) }],
      3: [{ open: h(10), close: h(19) }],
      4: [{ open: h(10), close: h(19) }],
      5: [{ open: h(10), close: h(19) }],
      6: [{ open: h(9), close: h(18) }],
    },
    mapsQuery: 'Oficina de Bolos, Marcus Center, Avenida Coronel Colares Moreira 1000, Renascença, São Luís - MA',
    source: 'real',
  },
]

export const getUnit = (id: Unit['id']) => units.find((u) => u.id === id)!
