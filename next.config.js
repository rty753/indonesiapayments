/** @type {import('next').NextConfig} */
const nextConfig = {
  // [railway] standalone server output; also valid on Vercel
  output: 'standalone',
  // [railway] ported from vercel.json (Vercel keeps reading vercel.json; Next.js applies these too)
  async headers() {
    return [
      {
        "source": "/(.*)",
        "headers": [
          {
            "key": "X-Content-Type-Options",
            "value": "nosniff"
          },
          {
            "key": "X-Frame-Options",
            "value": "DENY"
          },
          {
            "key": "X-XSS-Protection",
            "value": "1; mode=block"
          },
          {
            "key": "Referrer-Policy",
            "value": "strict-origin-when-cross-origin"
          }
        ]
      }
    ];
  },
  // [railway] ported from vercel.json (Vercel keeps reading vercel.json; Next.js applies these too)
  async redirects() {
    return [
      {
        "source": "/index",
        "destination": "/",
        "permanent": true
      }
    ];
  },
  trailingSlash: true,
  images: {
    domains: ['images.unsplash.com'],
  },
}

module.exports = nextConfig