import { useState } from 'react'
import { CartDrawer } from './components/overlays/CartDrawer'
import { ContactDialog } from './components/overlays/ContactDialog'
import { PieBuilderDialog } from './components/overlays/PieBuilder'
import { ProductDialog } from './components/overlays/ProductDialog'
import { Floating } from './components/layout/Floating'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import type { CategoryId } from './data/types'
import { useRevealOnScroll } from './hooks/useReveal'
import { Bestsellers } from './sections/Bestsellers'
import { Categories } from './sections/Categories'
import { Hero } from './sections/Hero'
import { PieBuilderCta } from './sections/PieBuilderCta'
import { Story } from './sections/Story'
import { Units } from './sections/Units'
import { CartProvider } from './store/cart'
import { UiProvider } from './store/ui'

function Page() {
  const [filter, setFilter] = useState<CategoryId | 'todos'>('todos')
  useRevealOnScroll()
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero onPickCategory={setFilter} />
        <Categories onPick={setFilter} />
        <Bestsellers filter={filter} onFilter={setFilter} />
        <PieBuilderCta />
        <Story />
        <Units />
      </main>
      <Footer />
      <Floating />
      <CartDrawer />
      <ProductDialog />
      <ContactDialog />
      <PieBuilderDialog />
    </>
  )
}

export default function App() {
  return (
    <CartProvider>
      <UiProvider>
        <Page />
      </UiProvider>
    </CartProvider>
  )
}
