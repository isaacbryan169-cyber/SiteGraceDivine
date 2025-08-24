'use client'
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { CartDrawer } from './CartDrawer'
import type { Product } from '@/lib/products'

type CartItem = Product & { qty: number }

type CartContextType = {
  items: CartItem[]
  addItem: (p: Product) => void
  removeItem: (slug: string) => void
  updateQty: (slug: string, qty: number) => void
  totalQty: number
  totalPrice: number
  openCart: () => void
  closeCart: () => void
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [open, setOpen] = useState(false)

  // load from localStorage
  useEffect(() => {
    const raw = localStorage.getItem('cart')
    if (raw) setItems(JSON.parse(raw))
  }, [])

  // persist
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items))
  }, [items])

  const addItem = (p: Product) => {
    setItems(prev => {
      const existing = prev.find(i => i.slug === p.slug)
      if (existing) {
        return prev.map(i => i.slug === p.slug ? { ...i, qty: i.qty + 1 } : i)
      }
      return [...prev, { ...p, qty: 1 }]
    })
    setOpen(true)
  }
  const removeItem = (slug: string) => setItems(prev => prev.filter(i => i.slug !== slug))
  const updateQty = (slug: string, qty: number) => setItems(prev => prev.map(i => i.slug === slug ? { ...i, qty: Math.max(1, qty) } : i))

  const { totalQty, totalPrice } = useMemo(() => {
    const totalQty = items.reduce((a, b) => a + b.qty, 0)
    const totalPrice = items.reduce((a, b) => a + b.qty * b.price, 0)
    return { totalQty, totalPrice }
  }, [items])

  const value: CartContextType = {
    items, addItem, removeItem, updateQty, totalQty, totalPrice,
    openCart: () => setOpen(true),
    closeCart: () => setOpen(false),
  }

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer open={open} onClose={() => setOpen(false)} />
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
