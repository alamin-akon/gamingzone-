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
  return <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-20 pt-32 md:gap-12 md:pt-36">
    <Link href="/collections" className="flex w-fit items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowLeft className="size-4" /> All products</Link>
    <div className="grid items-start gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border bg-card sm:aspect-[5/4] lg:sticky lg:top-28"><Image src={product.image} alt={product.name} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" priority /><div className="absolute bottom-4 left-4 rounded-full border border-border/70 bg-background/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-foreground backdrop-blur">{product.category}</div></div>
      <div className="flex flex-col gap-6 py-2 lg:py-8">
        <Link href={`/collections?category=${encodeURIComponent(product.category)}`} className="w-fit text-xs font-semibold uppercase tracking-[0.22em] text-primary">Explore {product.category}</Link>
        <h1 className="font-display text-balance text-5xl font-bold uppercase leading-[0.98] sm:text-6xl lg:text-7xl">{product.name}</h1>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground"><span className="flex gap-1" aria-label={`Rated ${product.rating} out of 5`}>{Array.from({ length: 5 }, (_, i) => <Star key={i} aria-hidden="true" className={`size-4 ${i < product.rating ? 'fill-primary text-primary' : ''}`} />)}</span><span>{product.rating.toFixed(1)} · {product.reviews} reviews</span></div>
        <p className="font-display text-4xl font-bold text-primary sm:text-5xl">${product.price.toLocaleString()}</p>
        <p className="border-y py-6 text-lg leading-relaxed text-muted-foreground">{product.blurb}</p>
        <p className="text-sm text-muted-foreground">Sample product · Price shown in USD</p>
        <button type="button" onClick={() => addToCart(product.id)} className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 font-bold uppercase text-primary-foreground transition-transform hover:-translate-y-0.5"><ShoppingBag className="size-5" /> Add to cart</button>
        <div className="flex flex-wrap gap-3"><button type="button" aria-pressed={liked} onClick={() => toggleWishlist(product.id)} className="flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-3.5 text-sm hover:bg-secondary"><Heart className={`size-4 ${liked ? 'fill-primary text-primary' : ''}`} />{liked ? 'Saved to wishlist' : 'Add to wishlist'}</button><button type="button" aria-pressed={compared} onClick={() => toggleCompare(product.id)} className="flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-3.5 text-sm hover:bg-secondary"><GitCompareArrows className="size-4" />{compared ? 'Added to compare' : 'Compare'}</button></div>
      </div>
    </div>
    <section className="grid gap-5 border-t pt-10 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:pt-14"><div className="flex flex-col gap-4"><p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Product overview</p><h2 className="font-display text-3xl font-bold uppercase leading-tight sm:text-4xl">The details<br />that matter.</h2><p className="max-w-md leading-relaxed text-muted-foreground">A closer look at {product.name}, with the key information from this listing in one place.</p></div><div className="grid gap-px overflow-hidden rounded-3xl border bg-border sm:grid-cols-2"><article className="flex min-h-36 flex-col justify-between gap-6 bg-card p-6"><span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Category</span><p className="font-display text-2xl font-bold uppercase">{product.category}</p></article><article className="flex min-h-36 flex-col justify-between gap-6 bg-card p-6"><span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Listed price</span><p className="font-display text-2xl font-bold">${product.price.toLocaleString()} <span className="text-sm font-medium text-muted-foreground">USD</span></p></article><article className="flex min-h-36 flex-col justify-between gap-6 bg-card p-6"><span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Customer rating</span><p className="font-display text-2xl font-bold">{product.rating.toFixed(1)} <span className="text-sm font-medium text-muted-foreground">/ 5</span></p></article><article className="flex min-h-36 flex-col justify-between gap-6 bg-card p-6"><span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Reviews</span><p className="font-display text-2xl font-bold">{product.reviews.toLocaleString()}</p></article></div></section>
    <section className="flex flex-col justify-between gap-6 rounded-3xl border border-primary/20 bg-secondary p-6 sm:flex-row sm:items-center sm:p-9"><div className="flex max-w-xl flex-col gap-2"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Find your fit</p><h2 className="font-display text-2xl font-bold uppercase sm:text-3xl">Compare before you choose.</h2><p className="text-sm leading-relaxed text-muted-foreground">See how {product.name} compares with the rest of the collection.</p></div><Link href={`/collections?category=${encodeURIComponent(product.category)}`} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border bg-background px-5 py-3 text-sm font-semibold hover:border-primary hover:text-primary">More in {product.category} <ArrowLeft className="size-4 rotate-180" /></Link></section>
  </div>
}
