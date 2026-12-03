import { ArrowUpRight, WhatsappLogo } from '@phosphor-icons/react'
import { categories } from '../../data/catalog'
import { company } from '../../data/company'
import { units } from '../../data/units'
import { telHref } from '../../lib/format'
import { useCart } from '../../store/cart'
import { useUi } from '../../store/ui'
import { Drip } from '../brand/Drip'
import { Logo } from '../brand/Logo'
import { Button } from '../ui/Button'
import { NAV } from '../../data/navigation'

const YEAR = new Date().getFullYear()

export function Footer() {
  const { open } = useCart()
  const { openContact } = useUi()
  const linkCls = 'text-caramel-200 transition hover:text-crumb'
  return (
    <footer id="contato" className="relative bg-cocoa-900 text-crumb">
      <Drip color="#F8ECDC" className="h-[90px] sm:h-[120px]" shine={false} />

      {/* chamada final */}
      <div className="mx-auto max-w-[1240px] px-5 pb-16 pt-8 sm:px-8">
        <div className="reveal grid gap-8 border-b border-crumb/10 pb-16 lg:grid-cols-12 lg:items-end">
          <h2 className="text-[clamp(2.2rem,4.8vw,4rem)] font-medium text-crumb lg:col-span-7">
            Encomenda para o fim de semana? <em className="font-normal italic text-caramel-400">Comece agora.</em>
          </h2>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Button size="lg" icon={ArrowUpRight} onClick={open}>
              Fazer pedido
            </Button>
            <Button size="lg" variant="outline-light" onClick={() => openContact('encomenda')}>
              <span className="inline-flex items-center gap-2">
                <WhatsappLogo size={20} weight="fill" aria-hidden /> Falar com a loja
              </span>
            </Button>
          </div>
        </div>

        <div className="grid gap-12 pt-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-5 max-w-[34ch] text-[0.95rem] text-caramel-200">
              Bolos, tortas, doces e salgados artesanais feitos com as receitas da família, em São Luís desde {company.foundedYear}.
            </p>
            <div className="mt-6 grid gap-1 text-[0.875rem]">
              <span className="font-semibold text-crumb">Pedidos online (plataforma atual)</span>
              <a className={linkCls} href={company.legacyOrdering.web} target="_blank" rel="noopener noreferrer">
                Site de pedidos
              </a>
              <span className="flex gap-4">
                <a className={linkCls} href={company.legacyOrdering.android} target="_blank" rel="noopener noreferrer">
                  App Android
                </a>
                <a className={linkCls} href={company.legacyOrdering.ios} target="_blank" rel="noopener noreferrer">
                  App iOS
                </a>
              </span>
            </div>
          </div>

          <nav aria-label="Rodapé" className="lg:col-span-2">
            <p className="font-semibold">Navegação</p>
            <ul className="mt-4 grid gap-2.5 text-[0.95rem]">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a className={linkCls} href={n.href}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <p className="font-semibold">Categorias</p>
            <ul className="mt-4 grid gap-2.5 text-[0.95rem]">
              {categories.map((c) => (
                <li key={c.id}>
                  <a className={linkCls} href="#mais-pedidos">
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-4">
            <p className="font-semibold">Lojas e contatos</p>
            <ul className="mt-4 grid gap-5 text-[0.95rem]">
              {units.map((u) => (
                <li key={u.id}>
                  <p className="font-semibold text-crumb">
                    {u.name}
                    {u.label && <span className="ml-1.5 font-medium text-caramel-400">{u.label}</span>}
                  </p>
                  <p className="text-caramel-200">
                    {u.street}, {u.district}
                  </p>
                  <a className={`${linkCls} whitespace-nowrap font-semibold`} href={telHref(u.phone)}>
                    {u.phone}
                  </a>
                </li>
              ))}
              <li>
                <p className="font-semibold text-crumb">WhatsApp</p>
                <button type="button" onClick={() => openContact('geral')} className={`${linkCls} whitespace-nowrap font-semibold`}>
                  (98) 98791-6289
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-crumb/10 pt-8 text-[0.8125rem] text-caramel-200/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {YEAR} {company.name} · {company.legalName} · CNPJ {company.cnpj}
          </p>
          <p>Ilustrações provisórias, que serão substituídas pelas fotos dos produtos.</p>
        </div>
      </div>
    </footer>
  )
}
