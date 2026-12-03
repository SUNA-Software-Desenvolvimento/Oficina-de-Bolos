import { useEffect, useState } from 'react'
import type { Unit } from '../../data/types'
import { formatMinutes, getOpenState } from '../../lib/hours'

/** "Aberta agora · fecha às 19h" / "Fechada · abre amanhã às 9h" — no fuso de São Luís. */
export function OpenStatus({ unit, tone = 'dark' }: { unit: Unit; tone?: 'dark' | 'light' }) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 60_000)
    return () => window.clearInterval(t)
  }, [])
  const s = getOpenState(unit, now)
  const text = s.open ? `Aberta agora · fecha às ${formatMinutes(s.closesAt)}` : `Fechada${s.nextLabel ? ` · ${s.nextLabel.toLowerCase()}` : ''}`
  const muted = tone === 'dark' ? 'text-ink-soft' : 'text-caramel-200'
  return (
    <span className={`inline-flex items-center gap-2 text-[0.8125rem] font-medium ${muted}`}>
      <span className="relative flex size-2.5">
        {s.open && <span className="absolute inset-0 animate-ping rounded-full bg-[#6E8B3D] opacity-50" />}
        <span className={`relative size-2.5 rounded-full ${s.open ? 'bg-[#6E8B3D]' : 'bg-cocoa-300'}`} />
      </span>
      {text}
    </span>
  )
}
