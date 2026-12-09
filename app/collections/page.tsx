import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Collection } from '@/components/collection'
import { getProducts } from '@/lib/cms'

export default async function CollectionPage({ searchParams }: { searchParams: Promise<{ q?: string; category?: string }> }) {
  const [products, search] = await Promise.all([getProducts(), searchParams])
  return <><SiteHeader products={products} /><main><Collection key={`${search.q || ''}:${search.category || 'All'}`} products={products} initialSearch={search.q || ''} initialCategory={search.category || 'All'} /></main><SiteFooter /></>
}
