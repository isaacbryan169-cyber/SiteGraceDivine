'use client'
import Link from 'next/link'
import { useCart } from './CartContext'

export function Header() {
  const { openCart, totalQty } = useCart()
  return (
    <header className="border-b bg-white/80 backdrop-blur sticky top-0 z-40">
      <div className="container flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-block h-8 w-8 rounded-full bg-brand-600"></span>
          <span className="font-bold text-lg">BioMarket</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/products" className="hover:text-brand-700">Products</Link>
          <Link href="/contact" className="hover:text-brand-700">Contact</Link>
        </nav>
        <button className="btn-outline" onClick={openCart} aria-label="Open cart">
          Cart ({totalQty})
        </button>
      </div>
    </header>
  )
}
