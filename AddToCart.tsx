'use client'
import { useCart } from './CartContext'
import type { Product } from '@/lib/products'
import { clsx } from 'clsx'

export function AddToCart({ product, size='md' }: { product: Product, size?: 'sm'|'md' }) {
  const { addItem } = useCart()
  return (
    <button
      onClick={() => addItem(product)}
      className={clsx('btn-primary', size==='sm' ? 'px-3 py-1 text-sm' : 'px-4 py-2')}
    >
      Add to cart
    </button>
  )
}
