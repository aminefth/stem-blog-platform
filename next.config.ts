// next.config.js - Updated for Next.js 15.5.0
/** @type {import('next').NextConfig} */
const nextConfig = {
  // External packages for server components (moved from experimental)
  serverExternalPackages: ['prisma'],
  
  // Experimental features for Next.js 15
  experimental: {
    // mdxRs is enabled automatically in Next.js 15 with Turbopack
    optimizePackageImports: ['lucide-react', '@radix-ui/react-icons'],
  },
  
  // Image optimization for STEM content
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.jsdelivr.net',
        port: '',
        pathname: '/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  
  // Support for different file extensions
  pageExtensions: ['ts', 'tsx', 'js', 'jsx', 'md', 'mdx'],
  
  // Webpack configuration
  webpack: (config, { dev, isServer }) => {
    // Optimize for mathematical libraries
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      path: false,
      crypto: false,
    }
    
    // Optimize bundle size for production
    if (!dev && !isServer) {
      config.optimization.splitChunks = {
        ...config.optimization.splitChunks,
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            priority: 10,
            chunks: 'all',
          },
          scientific: {
            test: /[\\/]node_modules[\\/](katex|prismjs|mathjs|d3)[\\/]/,
            name: 'scientific',
            priority: 20,
            chunks: 'all',
          },
        },
      }
    }
    
    return config
  },
  
  // Redirects for better SEO
  async redirects() {
    return [
      {
        source: '/blog',
        destination: '/explore',
        permanent: true,
      },
      {
        source: '/articles',
        destination: '/explore',
        permanent: true,
      },
    ]
  },
  
  // Security and performance headers
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ]
  },
  
  // Performance and build settings
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  
  // TypeScript and ESLint settings
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    dirs: ['src'],
    ignoreDuringBuilds: false,
  },
}

module.exports = nextConfig