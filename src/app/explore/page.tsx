// src/app/explore/page.tsx - Server Component
import { ExploreClient } from '@/components/pages/explore-client'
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
  title: 'Explore STEM Stories - Discover Amazing Science & Technology',
  description: 'Explore cutting-edge research, breakthrough discoveries, and innovative solutions across Science, Technology, Engineering, and Mathematics.',
  keywords: ['STEM exploration', 'scientific discoveries', 'research papers', 'innovation', 'technology breakthroughs'],
  openGraph: {
    title: 'Explore STEM Stories - Discover Amazing Science & Technology',
    description: 'Dive deep into the world of STEM with curated content from leading researchers and innovators.',
    images: [{ url: '/og-explore.jpg', width: 1200, height: 630 }],
  },
}

export default function ExplorePage() {
  return <ExploreClient />
}

// ==========================================

