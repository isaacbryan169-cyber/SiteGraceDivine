# BioMarket — Next.js + Tailwind E‑commerce Starter

Modern, responsive, SEO-friendly storefront for organic/bio products.
- Next.js 14 (App Router) + React 18
- TailwindCSS
- Simple cart with Context + localStorage
- 6 product pages (+ dynamic SEO/OpenGraph)
- Contact form wired to API route (console demo)
- Sitemap + robots
- Mobile-first, accessible controls, semantic HTML

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Customize
- Edit product data in `lib/products.ts`
- Replace hero and product images with your assets (see `next.config.js` for allowed domains)
- Hook `/app/api/contact/route.ts` to your email/CRM
- Brand colors in `tailwind.config.ts`
