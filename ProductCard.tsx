import Link from 'next/link'
import Image from 'next/image'
import { AddToCart } from './AddToCart'
import type { Product } from '@/lib/products'

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="card overflow-hidden flex flex-col">
      <div className="relative h-48">
        <Image src={product.image} alt={product.name} fill className="object-cover" />
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <Link href={`/products/${product.slug}`} className="font-semibold text-lg hover:text-brand-700">{product.name}</Link>
        <p className="mt-1 text-sm text-neutral-600 line-clamp-2">{product.short}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-semibold">${"{product.price.toFixed(2)}"}</span>
          <AddToCart product={product} size="sm" />
        </div>
      </div>
    </div>
  )
}
