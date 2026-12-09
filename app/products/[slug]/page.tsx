import { notFound } from 'next/navigation'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ProductDetail } from '@/components/product-detail'
import { getProducts } from '@/lib/cms'

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const [{ slug }, products] = await Promise.all([params, getProducts()])
  const product = products.find((item) => item.id === slug)
  if (!product) notFound()
  return <><SiteHeader products={products} /><main><ProductDetail product={product} /></main><SiteFooter /></>
}
