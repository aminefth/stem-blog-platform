// src/app/layout.tsx - Optimized for your setup
import { ThemeProvider } from '@/components/theme-provider'
import { FontLoader } from '@/components/ui/font-loader'
import { Toaster } from '@/components/ui/toaster'
import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Navbar } from '../components/layout/navbar'
import './globals.css'

// Primary font with robust fallbacks
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  fallback: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
  preload: true,
  variable: '--font-inter',
})

// Monospace font for code
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
  fallback: ['Monaco', 'Menlo', 'Ubuntu Mono', 'monospace'],
})

export const metadata: Metadata = {
  title: {
    default: 'STEM Stories - Share Your Love for Discovery',
    template: '%s | STEM Stories'
  },
  description: 'A beautiful blogging platform for Science, Technology, Engineering, and Mathematics enthusiasts. Connect with curious minds and inspire innovation.',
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
  authors: [{ name: 'STEM Stories Team' }],
  creator: 'STEM Stories Team',
  publisher: 'STEM Stories',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://stemstories.dev',
    title: 'STEM Stories - Share Your Love for Discovery',
    description: 'Connect with curious minds and inspire the next generation of innovators',
    siteName: 'STEM Stories',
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
    title: 'STEM Stories - Share Your Love for Discovery',
    description: 'Connect with curious minds and inspire innovation',
    images: ['/og-image.jpg'],
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preconnect to font sources for faster loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* KaTeX CSS for mathematical expressions */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css"
          integrity="sha384-GvrOXuhMATgEsSwCs4smul74iXGOixntILdUW9XmUC6+HX0sLNAK3q71HotJqlAn"
          crossOrigin="anonymous"
        />
        
        {/* Prism CSS for syntax highlighting */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/themes/prism-tomorrow.css"
        />

        {/* Performance optimizations */}
        <link rel="dns-prefetch" href="https://cdn.jsdelivr.net" />
      </head>
      
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
        <FontLoader>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
          >
              <Navbar />
              <main className="pt-16">
                {children}
              </main>
              <Toaster />
          </ThemeProvider>
        </FontLoader>
      </body>
    </html>
  )
}