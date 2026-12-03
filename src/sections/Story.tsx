import { company } from '../data/company'

const ingredients = [
  { title: 'Tradição', text: `Atendemos São Luís desde ${company.foundedYear}.` },
  { title: 'Receitas de família', text: 'Os produtos saem do caderno de receitas escrito à mão pela família.' },
  { title: 'Produção artesanal', text: 'É feito como em casa, para quem gosta de bolo com gosto de bolo de vó.' },
  { title: 'Qualidade', text: 'Os ingredientes são escolhidos com cuidado, um por um.' },
  { title: 'Perto de quem é cliente', text: 'Três lojas na cidade. Para nós, a melhor recompensa é a satisfação de quem prova.' },
]

export function Story() {
  return (
    <section id="nossa-historia" aria-labelledby="story-title" className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="reveal lg:col-span-5">
          <p className="text-[0.95rem] font-semibold text-cherry-700">Nossa história</p>
          <p
            className="mt-2 font-display text-[clamp(6.5rem,17vw,13rem)] font-medium leading-[0.85] tracking-[-0.05em] text-cocoa-700"
            style={{ fontVariationSettings: "'SOFT' 100, 'WONK' 1, 'opsz' 144" }}
            aria-hidden
          >
            2003
          </p>
          <h2 id="story-title" className="mt-6 max-w-[16ch] text-[clamp(2rem,3.6vw,3rem)] font-medium text-cocoa-900">
            Uma história que começou em 2003, na cozinha
          </h2>
          <div className="mt-6 grid max-w-[52ch] gap-4 text-[1.05rem] text-ink-soft">
            <p>
              A Oficina de Bolos nasceu em São Luís para atender quem gosta de comida artesanal e sente falta do sabor de bolo de vó. Cada produto segue o caderno de receitas da família, uma herança que atravessa gerações e agrada a todos os gostos.
            </p>
            <p>Seguimos gostando do que fazemos e dividindo essa alegria com quem passa pelas nossas lojas.</p>
          </div>
        </div>

        <div className="reveal lg:col-span-7 lg:pt-10" style={{ transitionDelay: '120ms' }}>
          <div className="shell lg:[transform:rotate(0.8deg)]">
            <div className="core notebook relative overflow-hidden py-8 pl-16 pr-6 sm:pl-20 sm:pr-10">
              <p className="font-display text-[1.7rem] italic leading-[2rem] text-cocoa-900" style={{ fontVariationSettings: "'SOFT' 100, 'opsz' 30" }}>
                Ingredientes da casa
              </p>
              <ul className="mt-8">
                {ingredients.map((it) => (
                  <li key={it.title} className="flex gap-3 py-0 text-[1rem] leading-[2rem]">
                    <span className="mt-[0.55rem] grid size-[1.1rem] shrink-0 place-items-center rounded-[0.3rem] border-[1.5px] border-cherry-600/70" aria-hidden>
                      <svg viewBox="0 0 12 12" className="size-3 text-cherry-600">
                        <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span>
                      <strong className="font-semibold text-cocoa-900">{it.title}.</strong> <span className="text-ink-soft">{it.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-right font-display text-[1.15rem] italic leading-[2rem] text-cocoa-700" style={{ fontVariationSettings: "'SOFT' 100, 'opsz' 30" }}>
                — do caderno da família
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
