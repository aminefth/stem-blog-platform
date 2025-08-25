// src/app/about/page.tsx - Server Component
import { AboutClient } from '@/components/pages/about-client'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About STEM Stories - Our Mission to Inspire Scientific Discovery',
  description: 'Learn about STEM Stories, our mission to connect scientists, researchers, and curious minds. Discover how we\'re building the future of scientific communication.',
  keywords: ['about STEM Stories', 'scientific community', 'research platform', 'science communication', 'STEM education'],
  openGraph: {
    title: 'About STEM Stories - Our Mission to Inspire Scientific Discovery',
    description: 'Connecting curious minds and inspiring the next generation of innovators through engaging STEM content.',
    images: [{ url: '/og-about.jpg', width: 1200, height: 630 }],
  },
}

export default function AboutPage() {
  return <AboutClient />
}
