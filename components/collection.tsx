'use client'

import { useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import type { Product } from '@/lib/cms'
import { ProductCard } from './products'

const categories = ['All', 'GPUs', 'PCs', 'Peripherals', 'Monitors']
export function Collection({ products, initialSearch, initialCategory }: { products: Product[]; initialSearch: string; initialCategory: string }) {
  const [query, setQuery] = useState(initialSearch)
  const [category, setCategory] = useState(categories.includes(initialCategory) ? initialCategory : 'All')
  const [sort, setSort] = useState('featured')
  const visible = products.filter((product) => (category === 'All' || category === product.category) && `${product.name} ${product.blurb} ${product.category}`.toLowerCase().includes(query.toLowerCase().trim())).sort((a, b) => sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : 0)
  return <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 pb-20 pt-36"><div className="flex flex-col gap-4 border-b pb-10"><p className="text-sm font-semibold uppercase tracking-widest text-primary">The VOLTCORE collection</p><h1 className="font-display text-5xl font-bold uppercase md:text-7xl">Find your <span className="text-primary">edge.</span></h1><p className="max-w-xl text-muted-foreground">Explore the hardware that takes your setup further. Find your next upgrade, from graphics to gaming essentials.</p></div>
    <div className="flex flex-wrap items-center gap-3"><details className="group relative"><summary className="flex cursor-pointer list-none items-center gap-2 rounded-xl border bg-card px-4 py-3 text-sm font-semibold"><SlidersHorizontal className="size-4" /> Filters</summary><div className="absolute left-0 top-full z-20 mt-2 flex w-64 flex-col gap-2 rounded-2xl border bg-card p-5 shadow-xl"><p className="pb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Category</p>{categories.map((item) => <button type="button" key={item} onClick={() => setCategory(item)} aria-pressed={item === category} className={`rounded-lg px-3 py-2 text-left text-sm ${item === category ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'}`}>{item}</button>)}</div></details>
      <label className="flex min-w-48 flex-1 items-center gap-2 rounded-xl border bg-card px-4 py-3"><Search className="size-4 text-muted-foreground" /><span className="sr-only">Search collection</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" type="search" className="w-full bg-transparent text-sm outline-none" /></label><label className="sr-only" htmlFor="sort-products">Sort products</label><select id="sort-products" value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-xl border bg-card px-4 py-3 text-sm"><option value="featured">Sort: Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div>
    <div className="flex items-center justify-between text-sm text-muted-foreground"><p>{visible.length} {visible.length === 1 ? 'product' : 'products'} {category !== 'All' ? `in ${category}` : ''}</p><p>Sample catalog · prices in USD</p></div>
    {visible.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{visible.map((product) => <ProductCard product={product} key={product.id} />)}</div> : <div className="rounded-3xl border bg-card p-12 text-center"><p className="font-display text-2xl">No products found</p><p className="pt-2 text-sm text-muted-foreground">Try a different search or category.</p><button type="button" onClick={() => { setQuery(''); setCategory('All') }} className="pt-4 text-sm text-primary">Clear filters</button></div>}
  </div>
}
