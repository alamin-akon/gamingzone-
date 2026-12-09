'use client'

import { Box, Heart, Search, ShoppingBag, User } from 'lucide-react'
import { useCart } from './cart-context'

const links = [
  { href: '#specs', label: 'Architecture' },
  { href: '#products', label: 'Shop' },
  { href: '#builds', label: 'Builds' },
  { href: '#configure', label: 'Configure' },
]

export function SiteHeader() {
  const { count, wishlist } = useCart()

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl border bg-background/70 px-4 py-3 backdrop-blur-xl md:px-6">
        <a href="#top" className="flex items-center gap-2" aria-label="VOLTCORE home">
          <Box className="size-6 text-primary" aria-hidden="true" />
          <span className="font-display text-lg font-bold tracking-widest">VOLTCORE</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 rounded-full border bg-secondary/60 p-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <label className="hidden items-center gap-2 rounded-full border bg-secondary/60 px-3 py-1.5 lg:flex">
            <span className="sr-only">Search products</span>
            <Search className="size-4 text-muted-foreground" aria-hidden="true" />
            <input
              type="search"
              placeholder="Search"
              className="w-32 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </label>
          <IconButton label={`Wishlist, ${wishlist.size} items`} badge={wishlist.size}>
            <Heart className="size-5" aria-hidden="true" />
          </IconButton>
          <IconButton label={`Cart, ${count} items`} badge={count}>
            <ShoppingBag className="size-5" aria-hidden="true" />
          </IconButton>
          <IconButton label="Account">
            <User className="size-5" aria-hidden="true" />
          </IconButton>
        </div>
      </div>
    </header>
  )
}

function IconButton({
  label,
  badge,
  children,
}: {
  label: string
  badge?: number
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className="relative flex size-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary"
    >
      {children}
      {badge ? (
        <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
          {badge}
        </span>
      ) : null}
    </button>
  )
}
