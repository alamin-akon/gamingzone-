'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'

type CartContextValue = {
  count: number
  items: Record<string, number>
  wishlist: Set<string>
  compare: Set<string>
  cartOpen: boolean
  openCart: () => void
  closeCart: () => void
  addToCart: (id: string) => void
  updateQuantity: (id: string, change: number) => void
  toggleWishlist: (id: string) => void
  toggleCompare: (id: string) => void
}
const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({})
  const [cartOpen, setCartOpen] = useState(false)
  const openCart = useCallback(() => setCartOpen(true), [])
  const closeCart = useCallback(() => setCartOpen(false), [])
  const [wishlist, setWishlist] = useState<Set<string>>(new Set())
  const [compare, setCompare] = useState<Set<string>>(new Set())
  const updateQuantity = useCallback((id: string, change: number) => setItems((previous) => {
    const next = { ...previous }
    next[id] = (next[id] || 0) + change
    if (next[id] <= 0) delete next[id]
    return next
  }), [])
  const addToCart = useCallback((id: string) => { updateQuantity(id, 1); openCart() }, [updateQuantity, openCart])
  const toggleWishlist = useCallback((id: string) => setWishlist((previous) => {
    const next = new Set(previous); next.has(id) ? next.delete(id) : next.add(id); return next
  }), [])
  const toggleCompare = useCallback((id: string) => setCompare((previous) => {
    const next = new Set(previous); next.has(id) ? next.delete(id) : next.add(id); return next
  }), [])
  const count = Object.values(items).reduce((total, quantity) => total + quantity, 0)
  const value = useMemo(() => ({ count, items, wishlist, compare, cartOpen, openCart, closeCart, addToCart, updateQuantity, toggleWishlist, toggleCompare }), [count, items, wishlist, compare, cartOpen, openCart, closeCart, addToCart, updateQuantity, toggleWishlist, toggleCompare])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
