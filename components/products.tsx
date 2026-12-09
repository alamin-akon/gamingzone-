'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, GitCompareArrows, Heart, ShoppingBag, Star } from 'lucide-react'
import type { Product } from '@/lib/cms'
import { useCart } from './cart-context'
import { Reveal } from './reveal'

const categories = ['All', 'GPUs', 'PCs', 'Peripherals', 'Monitors']
export function Products({ products }: { products: Product[] }) {
  const [active, setActive] = useState('All')
  const visible = active === 'All' ? products : products.filter((product) => product.category === active)
  return <Reveal id="products" className="px-4 py-16 md:py-24"><div className="mx-auto flex max-w-7xl flex-col gap-8">
    <div data-reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div className="flex flex-col gap-2"><p className="text-sm text-primary">Sample catalog · prices in USD</p><h2 className="font-display text-4xl font-bold uppercase md:text-5xl">Featured <span className="text-primary">Products</span></h2></div><Link href="/collections" className="flex items-center gap-2 text-sm font-semibold text-primary">View all products <ArrowRight className="size-4" /></Link></div>
    <div className="flex flex-wrap gap-2" aria-label="Filter featured products">{categories.map((category) => <button key={category} type="button" aria-pressed={active === category} onClick={() => setActive(category)} className={`rounded-full border px-4 py-2 text-sm ${active === category ? 'border-primary bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}>{category}</button>)}</div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{visible.map((product) => <ProductCard key={product.id} product={product} />)}</div>
  </div></Reveal>
}
export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, wishlist, toggleCompare, compare } = useCart()
  const [added, setAdded] = useState(false)
  const liked = wishlist.has(product.id)
  return <article className="group flex flex-col overflow-hidden rounded-3xl border bg-card">
    <div className="relative aspect-[4/3] overflow-hidden bg-secondary"><Link href={`/products/${product.id}`} aria-label={`View ${product.name}`} className="absolute inset-0"><Image src={product.image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" /></Link>
      <button type="button" onClick={() => toggleWishlist(product.id)} aria-pressed={liked} aria-label={liked ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`} className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full bg-background/70 text-foreground backdrop-blur"><Heart className={`size-5 ${liked ? 'fill-primary text-primary' : ''}`} /></button>
      <span className="absolute left-3 top-3 rounded-full bg-background/70 px-3 py-1 text-xs uppercase tracking-wider text-foreground backdrop-blur">{product.category}</span></div>
    <div className="flex flex-1 flex-col gap-4 p-5"><div className="flex items-start justify-between gap-3"><div className="flex flex-col gap-1"><h3 className="font-display text-xl font-semibold"><Link href={`/products/${product.id}`} className="hover:text-primary">{product.name}</Link></h3><p className="text-sm text-muted-foreground">{product.blurb}</p></div><p className="font-display text-xl font-bold text-primary">${product.price.toLocaleString()}</p></div>
      <div className="flex items-center gap-1 text-sm text-muted-foreground"><span className="sr-only">Rated {product.rating} out of 5</span>{Array.from({ length: 5 }, (_, index) => <Star key={index} className={`size-3.5 ${index < product.rating ? 'fill-primary text-primary' : 'text-muted-foreground/40'}`} aria-hidden="true" />)}<span className="ml-1">({product.reviews})</span><button type="button" aria-pressed={compare.has(product.id)} onClick={() => toggleCompare(product.id)} className="ml-auto flex items-center gap-1 hover:text-primary"><GitCompareArrows className="size-4" />{compare.has(product.id) ? 'Added' : 'Compare'}</button></div>
      <button type="button" onClick={() => { addToCart(product.id); setAdded(true); setTimeout(() => setAdded(false), 1400) }} className="mt-auto flex items-center justify-center gap-2 rounded-xl bg-primary py-3 font-semibold text-primary-foreground transition-transform active:scale-95">{added ? 'Added!' : 'Add to Cart'} <ShoppingBag className="size-4" /></button>
    </div></article>
}
