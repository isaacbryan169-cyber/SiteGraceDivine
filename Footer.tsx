import Link from 'next/link'

export function Footer() {
  return (
    <footer className="mt-16 border-t">
      <div className="container py-10 text-sm text-neutral-600 flex flex-col md:flex-row gap-4 md:items-center justify-between">
        <p>&copy; {new Date().getFullYear()} BioMarket. All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="/contact">Support</Link>
          <a href="https://example.com" target="_blank" rel="noreferrer">Privacy</a>
          <a href="https://example.com" target="_blank" rel="noreferrer">Terms</a>
        </div>
      </div>
    </footer>
  )
}
