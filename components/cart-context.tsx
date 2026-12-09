'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'

type CartContextValue = {
  count: number
  wishlist: Set<string>
  addToCart: (id: string) => void
  toggleWishlist: (id: string) => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState(0)
  const [wishlist, setWishlist] = useState<Set<string>>(new Set())

  const addToCart = useCallback(() => setCount((c) => c + 1), [])
  const toggleWishlist = useCallback((id: string) => {
    setWishlist((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const value = useMemo(
    () => ({ count, wishlist, addToCart, toggleWishlist }),
    [count, wishlist, addToCart, toggleWishlist],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
