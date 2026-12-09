import { notFound } from 'next/navigation'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { StorePage } from '@/components/store-pages'
import { getProducts } from '@/lib/cms'

const sections = ['cart', 'wishlist', 'compare', 'checkout', 'login', 'about', 'contact', 'policy']
export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  if (!sections.includes(section)) notFound()
  const products = await getProducts()
  return <><SiteHeader products={products} /><main><StorePage section={section} products={products} /></main><SiteFooter /></>
}
