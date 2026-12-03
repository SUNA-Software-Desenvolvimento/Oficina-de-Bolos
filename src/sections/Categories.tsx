import { ArrowRight } from '@phosphor-icons/react'
import { categories } from '../data/catalog'
import type { CategoryId } from '../data/types'
import { ProductVisual } from '../components/brand/Art'

const layout: Partial<Record<CategoryId, { cell: string; tone: string; art: string; title: string }>> = {
  bolos: {
    cell: 'sm:col-span-2 lg:col-span-6 lg:row-span-2',
    tone: 'bg-peach-200',
    art: 'w-[88%] sm:w-[60%] lg:w-full lg:mt-6',
    title: 'text-[clamp(2.2rem,4vw,3.2rem)]',
  },
  tortas: { cell: 'sm:col-span-2 lg:col-span-6', tone: 'bg-crumb', art: 'w-[58%] sm:w-[44%] lg:w-[52%]', title: 'text-[1.9rem]' },
  doces: { cell: 'lg:col-span-3', tone: 'bg-vanilla-100', art: 'w-[70%] sm:w-full', title: 'text-[1.7rem]' },
  salgados: { cell: 'lg:col-span-3', tone: 'bg-crumb', art: 'w-[70%] sm:w-full', title: 'text-[1.7rem]' },
}

export function Categories({ onPick }: { onPick: (c: CategoryId) => void }) {
  return (
    <section id="cardapio" aria-labelledby="cat-title" className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-28">
      <div className="reveal grid gap-6 md:grid-cols-12 md:items-end">
        <h2 id="cat-title" className="text-[clamp(2.1rem,4.2vw,3.5rem)] font-medium text-cocoa-900 md:col-span-7">
          O que sai da nossa cozinha
        </h2>
        <p className="max-w-[44ch] text-[1.05rem] text-ink-soft md:col-span-5 md:justify-self-end">
          Para o café da tarde, o aniversário ou a festa inteira. Escolha uma vitrine para ver os itens.
        </p>
      </div>

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)_minmax(0,1fr)]">
        {categories.filter((c) => c.showOnHome && layout[c.id]).map((c, i) => {
          const l = layout[c.id]!
          return (
            <li key={c.id} className={`reveal shell ${l.cell}`} style={{ transitionDelay: `${i * 90}ms` }}>
              <a
                href="#mais-pedidos"
                onClick={() => onPick(c.id)}
                className={`core group relative flex h-full min-h-[15rem] flex-col justify-between overflow-hidden p-6 transition-transform duration-700 ease-[var(--ease-spring)] hover:-translate-y-1 ${l.tone} ${
                  c.id === 'tortas' ? 'sm:flex-row sm:items-center' : ''
                }`}
              >
                <div className={`relative z-10 ${c.id === 'tortas' ? 'sm:max-w-[44%] lg:max-w-[40%]' : ''}`}>
                  <h3 className={`${l.title} font-medium text-cocoa-900`}>{c.name}</h3>
                  <p className="mt-2 max-w-[30ch] text-[0.95rem] text-ink-soft">{c.tagline}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[0.92rem] font-semibold text-cherry-700">
                    Ver {c.name.toLowerCase()}
                    <span className="grid size-7 place-items-center rounded-full bg-cherry-600/10 transition-transform duration-500 ease-[var(--ease-spring)] group-hover:translate-x-1">
                      <ArrowRight size={14} weight="bold" aria-hidden />
                    </span>
                  </span>
                </div>
                <div className={`mx-auto mt-4 self-center transition-transform duration-700 ease-[var(--ease-spring)] group-hover:scale-[1.04] ${l.art}`}>
                  <ProductVisual image={c.image} art={c.art} alt={c.name} />
                </div>
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
