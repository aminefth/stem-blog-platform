
// src/components/pages/home-client.tsx - Client Component with interactions
'use client'

import { Hero } from '@/components/layout/hero'
import { Navbar } from '@/components/layout/navbar'
import { FloatingParticles } from '@/components/ui/floating-particles'
import { Suspense, lazy, useEffect, useState } from 'react'

// Lazy load components for better performance
const CategoryNavigation = lazy(() => 
  import('@/components/blog/category-navigation').then(module => ({ 
    default: module.CategoryNavigation 
  }))
)
const FeaturedPosts = lazy(() => 
  import('@/components/blog/featured-posts').then(module => ({ 
    default: module.FeaturedPosts 
  }))
)
const CallToAction = lazy(() => 
  import('@/components/layout/call-to-action').then(module => ({ 
    default: module.CallToAction 
  }))
)

// Loading components
const CategorySkeleton = () => (
  <div className="flex flex-wrap justify-center gap-4 mb-12">
    {[...Array(6)].map((_, i) => (
      <div 
        key={i} 
        className="h-12 w-32 bg-stem-pale-blue/30 dark:bg-stem-dark-blue/30 rounded-full animate-pulse"
      />
    ))}
  </div>
)

const PostsSkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
    {[...Array(4)].map((_, i) => (
      <div 
        key={i} 
        className="bg-background/60 backdrop-blur border border-stem-gray-300/20 dark:border-stem-gray-600/20 rounded-2xl overflow-hidden"
      >
        <div className="h-48 bg-stem-pale-blue/30 dark:bg-stem-dark-blue/30 animate-pulse" />
        <div className="p-6 space-y-4">
          <div className="h-4 bg-stem-gray-300/50 dark:bg-stem-gray-600/50 rounded animate-pulse" />
          <div className="h-6 bg-stem-gray-300/50 dark:bg-stem-gray-600/50 rounded animate-pulse" />
          <div className="space-y-2">
            <div className="h-3 bg-stem-gray-300/30 dark:bg-stem-gray-600/30 rounded animate-pulse" />
            <div className="h-3 bg-stem-gray-300/30 dark:bg-stem-gray-600/30 rounded animate-pulse w-3/4" />
          </div>
        </div>
      </div>
    ))}
  </div>
)

const CTASkeleton = () => (
  <div className="max-w-4xl mx-auto">
    <div className="bg-stem-purple/20 dark:bg-stem-purple/10 rounded-3xl p-12 animate-pulse">
      <div className="space-y-6 text-center">
        <div className="h-8 bg-stem-purple/30 dark:bg-stem-purple/20 rounded mx-auto w-3/4" />
        <div className="h-4 bg-stem-purple/20 dark:bg-stem-purple/10 rounded mx-auto w-1/2" />
        <div className="h-12 bg-stem-purple/30 dark:bg-stem-purple/20 rounded mx-auto w-48" />
      </div>
    </div>
  </div>
)

export function HomeClient() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('')
  const [scrollProgress, setScrollProgress] = useState(0)

  // Enhanced scroll behavior
  useEffect(() => {
    let ticking = false

    const updateScrollState = () => {
      const scrollY = window.scrollY
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight
      
      setIsScrolled(scrollY > 100)
      
      // Calculate scroll progress
      const progress = Math.min(100, (scrollY / (documentHeight - windowHeight)) * 100)
      setScrollProgress(progress)
      
      // Determine active section for navigation
      const sections = ['hero', 'categories', 'featured', 'cta']
      const scrollPosition = scrollY + windowHeight / 2
      
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
      
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollState)
        ticking = true
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    updateScrollState() // Initial call

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Intersection Observer for animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in')
        }
      })
    }, observerOptions)

    // Observe all animatable elements
    const elements = document.querySelectorAll('.animate-on-scroll')
    elements.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* Enhanced background with dynamic effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Primary gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-stem-pale-blue/20 via-background to-stem-pale-blue/5 dark:from-stem-dark-blue/30 dark:via-background dark:to-stem-darker-blue/20" />
        
        {/* Dynamic mesh gradient overlay */}
        <div 
          className="absolute inset-0 opacity-30 dark:opacity-20"
          style={{
            backgroundImage: `
              radial-gradient(circle at 25% 25%, rgb(var(--color-stem-purple)) 0%, transparent 50%),
              radial-gradient(circle at 75% 75%, rgb(var(--color-stem-blue)) 0%, transparent 50%),
              radial-gradient(circle at 75% 25%, rgb(var(--color-stem-pink)) 0%, transparent 50%),
              radial-gradient(circle at 25% 75%, rgb(var(--color-stem-green)) 0%, transparent 50%)
            `,
            filter: 'blur(60px)',
            transform: isScrolled ? 'scale(1.1)' : 'scale(1)',
            transition: 'transform 0.8s ease-out'
          }}
        />
        
        {/* Animated grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]"
          style={{
            backgroundImage: `
              linear-gradient(rgb(var(--color-stem-blue)) 1px, transparent 1px),
              linear-gradient(90deg, rgb(var(--color-stem-blue)) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            animation: 'float 20s ease-in-out infinite'
          }}
        />
      </div>

      {/* Enhanced floating particles */}
      <FloatingParticles />
      
      {/* Progress indicator */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-stem-pale-blue/20 dark:bg-stem-dark-blue/20">
        <div 
          className="h-full bg-gradient-to-r from-stem-purple via-stem-pink to-stem-blue transition-all duration-300 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Enhanced navigation */}

      
      {/* Scroll to top button */}
      {isScrolled && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 bg-stem-purple text-white p-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 animate-pulse-glow"
          aria-label="Scroll to top"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}

      {/* Main content with enhanced structure */}
      <main className="relative z-10">
        {/* Hero Section */}
        <section id="hero" className="animate-on-scroll">
          <Hero />
        </section>

        {/* Content Container */}
        <div className="container mx-auto px-4 py-12 md:py-16 lg:py-20">
          {/* Category Navigation */}
          <section id="categories" className="animate-on-scroll mb-16 md:mb-20">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Explore STEM Fields
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Discover fascinating insights across all areas of Science, Technology, Engineering, and Mathematics
              </p>
            </div>
            <Suspense fallback={<CategorySkeleton />}>
              <CategoryNavigation />
            </Suspense>
          </section>

          {/* Featured Posts */}
          <section id="featured" className="animate-on-scroll mb-16 md:mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Featured Stories
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Dive into the latest discoveries, breakthroughs, and insights from our STEM community
              </p>
            </div>
            <Suspense fallback={<PostsSkeleton />}>
              <FeaturedPosts />
            </Suspense>
          </section>
        </div>

        {/* Call to Action */}
        <section id="cta" className="animate-on-scroll py-16 md:py-20 px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<CTASkeleton />}>
            <CallToAction />
          </Suspense>
        </section>
      </main>

      {/* Enhanced styles for animations */}
      <style jsx>{`
        .animate-on-scroll {
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .animate-on-scroll.animate-in {
          opacity: 1;
          transform: translateY(0);
        }
        
        @media (prefers-reduced-motion: reduce) {
          .animate-on-scroll {
            opacity: 1;
            transform: none;
            transition: none;
          }
        }
      `}</style>
    </>
  )
}