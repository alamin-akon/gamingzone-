import { BentoSpecs } from '@/components/bento-specs'
import { Builds } from '@/components/builds'
import { Configurator } from '@/components/configurator'
import { Hero } from '@/components/hero'
import { Products } from '@/components/products'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <BentoSpecs />
        <Products />
        <Builds />
        <Configurator />
      </main>
      <SiteFooter />
    </>
  )
}
