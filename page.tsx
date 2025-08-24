import { products } from '@/lib/products'
import { ProductCard } from '@/components/ProductCard'

export const metadata = { title: 'Products' }

export default function ProductsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">All Products</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(p => <ProductCard key={p.slug} product={p} />)}
      </div>
    </div>
  )
}
