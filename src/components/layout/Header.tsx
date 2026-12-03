import { ShoppingBagOpen } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import { useCart } from '../../store/cart'
import { NAV } from '../../data/navigation'
import { Logo } from '../brand/Logo'


function OrderButton({ light }: { light: boolean }) {
  const { open, count } = useCart()
  return (
    <button
      type="button"
      onClick={open}
      className={`group relative inline-flex min-h-11 items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-1.5 min-[400px]:pl-4 text-[0.92rem] font-semibold transition-all duration-500 ease-[var(--ease-spring)] active:scale-[0.98] ${
        light ? 'bg-crumb text-cocoa-900 hover:bg-peach-100' : 'bg-cherry-600 text-crumb hover:bg-cherry-700'
      }`}
      aria-label={count ? `Fazer pedido, ${count} ${count === 1 ? 'item' : 'itens'} no carrinho` : 'Fazer pedido'}
    >
      <span className="hidden sm:inline">Fazer pedido</span>
      <span className="hidden min-[400px]:inline sm:hidden">Pedido</span>
      <span className={`relative grid size-8 place-items-center rounded-full transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-105 ${light ? 'bg-cocoa-900/[0.08]' : 'bg-crumb/15'}`}>
        <ShoppingBagOpen size={17} weight="bold" aria-hidden />
        {count > 0 && (
          <span className="tabular absolute -right-1.5 -top-1.5 grid min-w-5 place-items-center rounded-full bg-cocoa-900 px-1 text-[0.7rem] font-bold leading-5 text-crumb ring-2 ring-crumb">
            {count}
          </span>
        )}
      </span>
    </button>
  )
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    // sentinela no topo da página: evita listener de scroll contínuo
    const sentinel = document.getElementById('topo')
    if (!sentinel) return
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting), { rootMargin: '40px 0px 0px 0px' })
    io.observe(sentinel)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? 'hidden' : ''
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const onChocolate = !scrolled && !menuOpen

  return (
    <>
      <a href="#conteudo" className="sr-only z-[60] rounded-full bg-crumb px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Pular para o conteúdo
      </a>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-5">
        <div
          className={`pointer-events-auto flex w-full items-center justify-between gap-2 rounded-full sm:gap-4 transition-all duration-700 ease-[var(--ease-spring)] ${
            scrolled
              ? 'max-w-[1240px] bg-crumb/85 py-2 pl-2 pr-2 sm:pl-3 shadow-[0_16px_40px_-24px_rgb(58_34_19/0.55)] ring-1 ring-cocoa-900/10 backdrop-blur-xl'
              : 'max-w-[1300px] bg-transparent px-2 py-2.5'
          }`}
        >
          <a href="#inicio" className="shrink-0 rounded-full" aria-label="Oficina de Bolos, página inicial" onClick={() => setMenuOpen(false)}>
            <Logo tone={onChocolate ? 'light' : 'dark'} compact={scrolled} />
          </a>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.slice(1).map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className={`rounded-full px-3.5 py-2.5 text-[0.92rem] font-medium transition-colors ${
                      onChocolate ? 'text-caramel-200 hover:bg-crumb/10 hover:text-crumb' : 'text-cocoa-800 hover:bg-cocoa-900/[0.06] hover:text-cocoa-950'
                    }`}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <OrderButton light={onChocolate} />
            <button
              type="button"
              className={`relative grid size-11 place-items-center rounded-full ring-1 transition lg:hidden ${
                onChocolate ? 'text-crumb ring-crumb/30' : 'text-cocoa-900 ring-cocoa-900/15'
              }`}
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className={`absolute h-[2px] w-5 rounded-full bg-current transition-transform duration-500 ease-[var(--ease-spring)] ${menuOpen ? 'rotate-45' : '-translate-y-[4px]'}`} />
              <span className={`absolute h-[2px] w-5 rounded-full bg-current transition-transform duration-500 ease-[var(--ease-spring)] ${menuOpen ? '-rotate-45' : 'translate-y-[4px]'}`} />
            </button>
          </div>
        </div>
      </header>

      <div
        id="menu-mobile"
        className={`fixed inset-0 z-40 bg-vanilla-50/92 backdrop-blur-2xl transition-opacity duration-500 ease-[var(--ease-spring)] lg:hidden ${
          menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <nav aria-label="Menu" className="flex min-h-[100dvh] flex-col justify-between px-6 pb-10 pt-28">
          <ul className="grid gap-1">
            {NAV.map((n, i) => (
              <li key={n.href} className="overflow-hidden">
                <a
                  href={n.href}
                  onClick={() => setMenuOpen(false)}
                  style={{ transitionDelay: menuOpen ? `${80 + i * 55}ms` : '0ms' }}
                  className={`block py-2 font-display text-[2.2rem] font-medium leading-tight text-cocoa-900 transition-all duration-700 ease-[var(--ease-spring)] ${
                    menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-[0.95rem] text-ink-soft">Anil · Cohama · Renascença — São Luís, MA</p>
        </nav>
      </div>
    </>
  )
}
