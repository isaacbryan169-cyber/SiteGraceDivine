import './globals.css'
import { ReactNode } from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { CartProvider } from '@/components/CartContext'

export const metadata = {
  metadataBase: new URL('https://example.com'),
  title: {
    default: 'BioMarket — Organic & Natural Foods',
    template: '%s | BioMarket'
  },
  description: 'Modern, organic e‑commerce for neem, chia, and natural foods.',
  openGraph: {
    title: 'BioMarket — Organic & Natural Foods',
    description: 'Shop neem grains, chia seeds and more.',
    type: 'website',
    url: 'https://example.com',
  }
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          <main className="container py-10">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}
