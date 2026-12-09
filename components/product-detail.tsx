'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, GitCompareArrows, Heart, ShoppingBag, Star } from 'lucide-react'
import type { Product } from '@/lib/cms'
import { useCart } from './cart-context'

export function ProductDetail({ product }: { product: Product }) {
  const { addToCart, wishlist, toggleWishlist, compare, toggleCompare } = useCart()
  const liked = wishlist.has(product.id)
  const compared = compare.has(product.id)
  return <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-20 pt-32 md:pt-36">
    <Link href="/collections" className="flex w-fit items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowLeft className="size-4" /> All products</Link>
    <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-16">
      <div className="relative aspect-square overflow-hidden rounded-3xl border bg-card"><Image src={product.image} alt={product.name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" priority /></div>
      <div className="flex flex-col gap-6 lg:py-6">
        <Link href={`/collections?category=${encodeURIComponent(product.category)}`} className="w-fit text-xs font-semibold uppercase tracking-widest text-primary">{product.category}</Link>
        <h1 className="font-display text-balance text-4xl font-bold uppercase md:text-6xl">{product.name}</h1>
        <div className="flex items-center gap-2 text-sm text-muted-foreground"><span className="flex gap-1" aria-label={`Rated ${product.rating} out of 5`}>{Array.from({ length: 5 }, (_, i) => <Star key={i} aria-hidden="true" className={`size-4 ${i < product.rating ? 'fill-primary text-primary' : ''}`} />)}</span><span>({product.reviews} reviews)</span></div>
        <p className="font-display text-3xl font-bold text-primary">${product.price.toLocaleString()}</p>
        <p className="border-y py-6 text-base leading-relaxed text-muted-foreground">{product.blurb}</p>
        <p className="text-sm text-muted-foreground">Sample product · Price shown in USD</p>
        <button type="button" onClick={() => addToCart(product.id)} className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 font-bold uppercase text-primary-foreground hover:opacity-90"><ShoppingBag className="size-5" /> Add to cart</button>
        <div className="flex flex-wrap gap-3"><button type="button" aria-pressed={liked} onClick={() => toggleWishlist(product.id)} className="flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm hover:bg-secondary"><Heart className={`size-4 ${liked ? 'fill-primary text-primary' : ''}`} />{liked ? 'Saved to wishlist' : 'Add to wishlist'}</button><button type="button" aria-pressed={compared} onClick={() => toggleCompare(product.id)} className="flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm hover:bg-secondary"><GitCompareArrows className="size-4" />{compared ? 'Added to compare' : 'Compare'}</button></div>
      </div>
    </div>
  </div>
}
