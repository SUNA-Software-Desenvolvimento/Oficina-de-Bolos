import type { OpeningWindow, Unit, Weekday } from '../data/types'

const TIMEZONE = 'America/Fortaleza' // São Luís usa UTC−3 sem horário de verão

export const WEEKDAY_NAMES = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'] as const

/** Dia da semana e minutos do dia no fuso de São Luís, independente do fuso do visitante. */
export function nowInSaoLuis(date = new Date()): { weekday: Weekday; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TIMEZONE,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '0'
  const map: Record<string, Weekday> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }
  return { weekday: map[get('weekday')] ?? 0, minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

export const formatMinutes = (m: number) => {
  const hh = Math.floor(m / 60)
  const mm = m % 60
  return mm === 0 ? `${hh}h` : `${hh}h${String(mm).padStart(2, '0')}`
}

export const formatWindows = (w?: OpeningWindow[]) =>
  !w || w.length === 0 ? 'Fechado' : w.map((x) => `${formatMinutes(x.open)} às ${formatMinutes(x.close)}`).join(' e ')

export type OpenState =
  | { open: true; closesAt: number }
  | { open: false; nextLabel: string | null }

/** Calcula se a unidade está aberta agora e, se não estiver, quando abre. */
export function getOpenState(unit: Unit, date = new Date()): OpenState {
  const { weekday, minutes } = nowInSaoLuis(date)
  const today = unit.hours[weekday] ?? []
  const current = today.find((w) => minutes >= w.open && minutes < w.close)
  if (current) return { open: true, closesAt: current.close }

  const laterToday = today.find((w) => w.open > minutes)
  if (laterToday) return { open: false, nextLabel: `Abre hoje às ${formatMinutes(laterToday.open)}` }

  for (let i = 1; i <= 7; i++) {
    const d = ((weekday + i) % 7) as Weekday
    const first = unit.hours[d]?.[0]
    if (first) {
      const dayLabel = i === 1 ? 'amanhã' : WEEKDAY_NAMES[d].toLowerCase()
      return { open: false, nextLabel: `Abre ${dayLabel} às ${formatMinutes(first.open)}` }
    }
  }
  return { open: false, nextLabel: null }
}

/** Agrupa dias com o mesmo horário: "Segunda a sexta · 9h às 19h". */
export function summarizeHours(unit: Unit): { days: string; hours: string; weekdays: Weekday[] }[] {
  const order: Weekday[] = [1, 2, 3, 4, 5, 6, 0]
  const rows: { from: Weekday; to: Weekday; text: string }[] = []
  for (const d of order) {
    const text = formatWindows(unit.hours[d])
    const last = rows[rows.length - 1]
    if (last && last.text === text) last.to = d
    else rows.push({ from: d, to: d, text })
  }
  return rows.map((r) => ({
    weekdays: order.slice(order.indexOf(r.from), order.indexOf(r.to) + 1),
    days: r.from === r.to ? WEEKDAY_NAMES[r.from] : `${WEEKDAY_NAMES[r.from]} a ${WEEKDAY_NAMES[r.to].toLowerCase()}`,
    hours: r.text,
  }))
}
