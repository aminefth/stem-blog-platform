// src/app/page.tsx - Server Component with metadata
import { HomeClient } from '@/components/pages/home-client'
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
  title: 'STEM Stories - Where Science Meets Passion',
  description: 'Discover, share, and celebrate the beauty of Science, Technology, Engineering, and Mathematics through engaging stories and insights.',
  keywords: [
    'STEM',
    'blog', 
    'science',
    'technology',
    'engineering', 
    'mathematics',
    'research',
    'discovery',
    'innovation',
    'education'
  ],
  openGraph: {
    title: 'STEM Stories - Where Science Meets Passion',
    description: 'Connect with curious minds and inspire the next generation of innovators',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'STEM Stories - Where Science Meets Passion',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'STEM Stories - Where Science Meets Passion',
    description: 'Connect with curious minds and inspire innovation',
    images: ['/og-image.jpg'],
  },
}

export default function HomePage() {
  return <HomeClient />
}

// ==========================================
