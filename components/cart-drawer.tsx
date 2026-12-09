'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import type { Product } from '@/lib/cms'
import { useCart } from './cart-context'

export function CartDrawer({ products }: { products: Product[] }) {
  const { items, count, cartOpen, closeCart, updateQuantity } = useCart()
  const dialog = useRef<HTMLDialogElement>(null)
  const selected = products.filter((product) => items[product.id])
  const subtotal = selected.reduce((sum, product) => sum + product.price * items[product.id], 0)
  useEffect(() => {
    const element = dialog.current
    if (!element) return
    if (cartOpen && !element.open) element.showModal()
    if (!cartOpen && element.open) element.close()
  }, [cartOpen])
  return <dialog ref={dialog} onClose={closeCart} aria-labelledby="cart-drawer-title" className="fixed inset-y-0 right-0 left-auto m-0 h-full max-h-none w-full max-w-md border-l bg-card p-0 text-foreground backdrop:bg-background/80">
    <div className="flex h-full flex-col gap-6 p-6"><div className="flex items-center justify-between border-b pb-5"><div><p className="text-xs uppercase tracking-widest text-primary">Your setup</p><h2 id="cart-drawer-title" className="font-display text-2xl font-bold uppercase">Your cart ({count})</h2></div><button type="button" onClick={closeCart} aria-label="Close cart" className="rounded-full p-2 hover:bg-secondary"><X className="size-5" /></button></div>
      {selected.length ? <div className="flex flex-1 flex-col gap-4 overflow-y-auto">{selected.map((product) => <article key={product.id} className="flex gap-4 border-b pb-4"><Link href={`/products/${product.id}`} onClick={closeCart} className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-secondary"><Image src={product.image} alt={product.name} fill sizes="80px" className="object-cover" /></Link><div className="flex min-w-0 flex-1 flex-col gap-2"><div className="flex items-start justify-between gap-2"><Link href={`/products/${product.id}`} onClick={closeCart} className="font-display font-bold hover:text-primary">{product.name}</Link><button type="button" onClick={() => updateQuantity(product.id, -items[product.id])} aria-label={`Remove ${product.name}`} className="text-muted-foreground hover:text-foreground"><Trash2 className="size-4" /></button></div><p className="text-sm text-primary">${product.price.toLocaleString()}</p><div className="flex items-center gap-3"><button type="button" onClick={() => updateQuantity(product.id, -1)} aria-label={`Decrease ${product.name} quantity`} className="rounded-md border p-1 hover:bg-secondary"><Minus className="size-4" /></button><span aria-label={`${product.name} quantity`}>{items[product.id]}</span><button type="button" onClick={() => updateQuantity(product.id, 1)} aria-label={`Increase ${product.name} quantity`} className="rounded-md border p-1 hover:bg-secondary"><Plus className="size-4" /></button><span className="ml-auto text-sm font-semibold">${(product.price * items[product.id]).toLocaleString()}</span></div></div></article>)}</div> : <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center"><ShoppingBag className="size-10 text-primary" /><p className="font-display text-xl font-bold">Your cart is empty</p><p className="text-sm text-muted-foreground">Explore the collection and find your next upgrade.</p></div>}
      {selected.length > 0 && <div className="flex justify-between border-t pt-5 font-display text-lg font-bold"><span>Subtotal</span><span>${subtotal.toLocaleString()}</span></div>}
      <Link href={count ? '/cart' : '/collections'} onClick={closeCart} className="flex items-center justify-center rounded-xl bg-primary px-5 py-4 text-sm font-bold uppercase text-primary-foreground">{count ? 'View cart' : 'Explore products'}</Link><p className="text-center text-xs text-muted-foreground">Preview cart resets when you refresh.</p>
    </div>
  </dialog>
}
