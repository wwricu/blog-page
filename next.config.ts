import type { NextConfig } from "next"
import withBundleAnalyzer from '@next/bundle-analyzer'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  expireTime: 30 * 24 * 60 * 60,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.wwr.icu',
        port: '',
        pathname: '**',
      },
    ],
  },
 async headers() {
   return [
     {
       source: '/sitemap.xml',
       headers: [
         {
           key: 'Cache-Control',
           value: 'public, s-maxage=3600, stale-while-revalidate=86400',
         },
         {
           key: 'CDN-Cache-Control',
           value: 'public, s-maxage=3600, stale-while-revalidate=86400',
         },
       ],
     },
   ]
 },
 async rewrites() {
    if (!process.env.API_URL) {
      return []
    }
    return [
        {
          source: '/api/open/:path*',
          destination: `${process.env.API_URL}/open/:path*`,
        },
      ]
  },
}

export default withBundleAnalyzer({ enabled: process.env.ANALYZE === 'true' })(nextConfig)
