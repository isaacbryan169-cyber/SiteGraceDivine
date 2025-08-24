import { MetadataRoute } from 'next'
import { products } from '@/lib/products'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://example.com'
  return [
    { url: base, changeFrequency: 'weekly', priority: 1 },
    { url: base + '/products', changeFrequency: 'weekly', priority: 0.9 },
    { url: base + '/contact', changeFrequency: 'monthly', priority: 0.5 },
    ...products.map(p => ({ url: `${base}/products/${p.slug}`, changeFrequency: 'monthly', priority: 0.8 }))
  ]
}
