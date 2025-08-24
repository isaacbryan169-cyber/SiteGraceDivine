/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'placehold.co' }
    ]
  },
  experimental: {
    serverActions: { allowedOrigins: ['*'] }
  }
}
module.exports = nextConfig
