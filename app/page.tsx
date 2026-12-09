import { BentoSpecs } from '@/components/bento-specs'
import { Builds } from '@/components/builds'
import { Configurator } from '@/components/configurator'
import { Hero } from '@/components/hero'
import { Products } from '@/components/products'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

import { getProducts } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export default async function Page() {
  const products = await getProducts()
  return (
    <>
      <SiteHeader products={products} />
      <main>
        <Hero />
        <BentoSpecs />
        <Products products={products} />
        <Builds />
        <Configurator />
      </main>
      <SiteFooter />
    </>
  )
}
