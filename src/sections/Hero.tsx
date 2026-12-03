import { ArrowDownRight, ArrowUpRight } from '@phosphor-icons/react'
import { categories } from '../data/catalog'
import type { CategoryId } from '../data/types'
import { Art } from '../components/brand/Art'
import { Drip } from '../components/brand/Drip'
import { Button, LinkButton } from '../components/ui/Button'
import { useCart } from '../store/cart'

export function Hero({ onPickCategory }: { onPickCategory: (c: CategoryId) => void }) {
  const { open } = useCart()
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative isolate">
      <div id="topo" className="absolute top-0 h-px w-full" aria-hidden />
      {/* faixa de chocolate onde o header se apoia */}
      <div className="h-[84px] bg-cocoa-900" aria-hidden />
      <Drip color="#3A2213" className="-mt-px h-[110px] sm:h-[150px]" />

      <div className="relative mx-auto -mt-2 grid max-w-[1240px] gap-10 px-5 pb-16 sm:-mt-16 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:pb-28">
        <div className="relative z-10 lg:col-span-7 lg:pt-14">
          <p className="reveal inline-flex items-center gap-2 rounded-full bg-crumb px-3.5 py-1.5 text-[0.85rem] font-semibold text-cocoa-700 ring-1 ring-cocoa-900/10">
            <span className="size-2 rounded-full bg-cherry-400" aria-hidden />
            Desde 2003 em São Luís
          </p>
          <h1
            id="hero-title"
            className="reveal mt-6 max-w-[13ch] text-[clamp(2.7rem,6.4vw,5.6rem)] lg:max-w-none font-medium text-cocoa-900"
            style={{ transitionDelay: '80ms' }}
          >
            <span className="lg:block">Do caderno </span>
            <span className="lg:block">da família </span>
            <em className="font-normal italic text-cocoa-700 lg:block lg:whitespace-nowrap">para a sua mesa.</em>
          </h1>
          <p className="reveal mt-6 max-w-[48ch] text-[1.08rem] leading-relaxed text-ink-soft" style={{ transitionDelay: '160ms' }}>
            Bolos, tortas, doces e salgados feitos de forma artesanal, com as receitas que a gente aprendeu em casa. São três lojas na cidade para você retirar ou pedir.
          </p>
          <div className="reveal mt-9 flex flex-wrap items-center gap-3" style={{ transitionDelay: '240ms' }}>
            <Button size="lg" icon={ArrowUpRight} onClick={open}>
              Faça seu pedido
            </Button>
            <LinkButton size="lg" variant="outline" href="#cardapio" icon={ArrowDownRight}>
              Conheça nosso cardápio
            </LinkButton>
          </div>
          <ul className="reveal mt-10 flex flex-wrap gap-x-5 gap-y-2 text-[0.95rem]" style={{ transitionDelay: '320ms' }} aria-label="Categorias">
            {categories.map((c) => (
              <li key={c.id}>
                <a
                  href="#mais-pedidos"
                  onClick={() => onPickCategory(c.id)}
                  className="font-semibold text-cocoa-800 underline decoration-caramel-400 decoration-2 underline-offset-[6px] transition hover:text-cherry-700 hover:decoration-cherry-600"
                >
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* composição ilustrada: bolo principal + satélites (tortas e salgados) */}
        <div className="relative lg:col-span-5 lg:-mt-6" aria-hidden>
          <div className="relative mx-auto aspect-square w-full max-w-[540px]">
            <div className="absolute inset-[6%] rounded-full bg-peach-200" />
            <div className="absolute inset-[14%] rounded-full border-2 border-dashed border-cocoa-700/15" />
            <div className="absolute inset-x-[2%] top-[14%] animate-[float-soft_7s_var(--ease-out-soft)_infinite]">
              <Art kind="cake-chocolate" className="w-full drop-shadow-[0_30px_30px_rgb(58_34_19/0.18)]" />
            </div>
            <div className="absolute -left-[2%] bottom-[4%] w-[38%] rounded-[1.75rem] bg-crumb p-2 shadow-[0_24px_40px_-26px_rgb(58_34_19/0.6)] ring-1 ring-cocoa-900/[0.06] [transform:rotate(-5deg)]">
              <div className="rounded-[1.35rem] bg-peach-100">
                <Art kind="slice-classic" className="w-full" />
              </div>
            </div>
            <div className="absolute -right-[1%] bottom-[10%] w-[30%] rounded-[1.75rem] bg-crumb p-2 shadow-[0_24px_40px_-26px_rgb(58_34_19/0.6)] ring-1 ring-cocoa-900/[0.06] [transform:rotate(6deg)]">
              <div className="rounded-[1.35rem] bg-peach-100">
                <Art kind="savory-coxinha" className="w-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
