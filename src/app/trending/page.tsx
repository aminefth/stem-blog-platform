// src/app/trending/page.tsx - Server Component
import { TrendingClient } from '@/components/pages/trending-client'
import type { Metadata, Viewport } from 'next'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' }
  ]
}

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  title: 'Trending STEM Stories - What\'s Hot in Science & Technology',
  description: 'Stay up-to-date with the most popular and trending topics in STEM. Discover what the community is talking about right now.',
  keywords: ['trending science', 'popular STEM topics', 'viral research', 'hot technology trends'],
  openGraph: {
    title: 'Trending STEM Stories - What\'s Hot in Science & Technology',
    description: 'Discover the most popular and engaging STEM content trending right now.',
    images: [{ url: '/og-trending.jpg', width: 1200, height: 630 }],
  },
}

export default function TrendingPage() {
  return <TrendingClient />
}
