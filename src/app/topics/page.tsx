// src/app/topics/page.tsx - Server Component  
import { TopicsClient } from '@/components/pages/topics-client'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'STEM Topics & Categories - Explore All Science Fields',
  description: 'Browse all STEM topics, categories, and tags. Find content organized by scientific disciplines, research areas, and emerging technologies.',
  keywords: ['STEM topics', 'science categories', 'research areas', 'scientific disciplines', 'technology topics'],
  openGraph: {
    title: 'STEM Topics & Categories - Explore All Science Fields',
    description: 'Comprehensive directory of STEM topics and categories for researchers, students, and science enthusiasts.',
    images: [{ url: '/og-topics.jpg', width: 1200, height: 630 }],
  },
}

export default function TopicsPage() {
  return <TopicsClient />
}
