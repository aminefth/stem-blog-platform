'use client'

import { Button } from '@/components/ui/button'
import {
  BookOpen,
  Edit3,
  Heart,
  Menu,
  Moon,
  Search,
  Sun,
  TrendingUp,
  User,
  X,
  Zap
} from 'lucide-react'
import { useTheme } from 'next-themes'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'

export function Navbar() {
  // State management
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [isScrolled, setIsScrolled] = useState(false)
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('up')
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [showSearchResults, setShowSearchResults] = useState(false)
  
  const { theme, setTheme } = useTheme()
  const pathname = usePathname()
  const lastScrollY = useRef(0)
  const searchInputRef = useRef<HTMLInputElement>(null)

  // Enhanced scroll detection with direction and hide/show logic
  useEffect(() => {
    let ticking = false
    
    const updateScrollState = () => {
      const scrollY = window.scrollY
      const scrollDifference = scrollY - lastScrollY.current
      
      // Update scroll state
      setIsScrolled(scrollY > 20)
      
      // Determine scroll direction (only if significant movement)
      if (Math.abs(scrollDifference) > 10) {
        setScrollDirection(scrollDifference > 0 ? 'down' : 'up')
        lastScrollY.current = scrollY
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

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  // Handle search with keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + K to focus search
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        searchInputRef.current?.focus()
      }
      
      // Escape to blur search
      if (e.key === 'Escape') {
        searchInputRef.current?.blur()
        setIsSearchFocused(false)
        setShowSearchResults(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Mock search suggestions with STEM categories
  const searchSuggestions = [
    { title: 'Quantum Computing Breakthroughs', category: 'Physics', trending: true },
    { title: 'AI in Drug Discovery', category: 'Biology', recent: true },
    { title: 'Sustainable Engineering Solutions', category: 'Engineering', popular: true },
    { title: 'Mathematical Patterns in Nature', category: 'Mathematics', trending: true },
  ]

  const handleSearchSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      // Navigate to search results
      window.location.href = `/search?q=${encodeURIComponent(searchTerm)}`
    }
  }, [searchTerm])

  const navLinks = [
    { href: '/explore', label: 'Explore', icon: BookOpen },
    { href: '/trending', label: 'Trending', icon: TrendingUp },
    { href: '/topics', label: 'Topics', icon: Zap },
    { href: '/about', label: 'About' },
  ]

  const isActiveLink = (href: string) => pathname === href || pathname.startsWith(href + '/')

  // Dynamic navbar classes based on scroll state
  const navbarClasses = `
    fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-out
    bg-background/95 backdrop-blur-xl border-b border-border/60 shadow-sm
    ${isScrolled 
      ? `${scrollDirection === 'down' ? '-translate-y-full' : 'translate-y-0'}
         shadow-md` 
      : 'bg-background/80'
    }
  `

  return (
    <>
      {/* Navbar with smooth scroll behavior */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-out
        bg-background/95 backdrop-blur-xl border-b border-border/60 shadow-sm
        ${isScrolled ? 'py-2.5' : 'py-3'}
        ${scrollDirection === 'down' && isScrolled ? '-translate-y-full' : 'translate-y-0'}
      `}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Logo Section */}
            <Link href="/" className="flex items-center space-x-3 group" aria-label="Home">
              <div className="relative">
                <div className={`
                  bg-gradient-to-br from-stem-purple to-stem-pink rounded-xl 
                  flex items-center justify-center transition-all duration-300
                  group-hover:scale-110 group-active:scale-95
                  ${isScrolled ? 'w-9 h-9' : 'w-10 h-10'}
                  shadow-lg group-hover:shadow-xl group-hover:shadow-stem-purple/30
                `}>
                  <Heart className={`text-white ${isScrolled ? 'w-4 h-4' : 'w-5 h-5'}`} />
                </div>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-stem-purple to-stem-pink opacity-0 group-hover:opacity-30 blur-lg transition-all duration-500 -z-10" />
              </div>
              
              <div className={`transition-all duration-300 ${isScrolled ? 'opacity-0 w-0 overflow-hidden sm:opacity-100 sm:w-auto sm:ml-2' : 'ml-2'}`}>
                <h1 className="text-xl font-bold bg-gradient-to-r from-stem-purple via-stem-pink to-stem-blue bg-clip-text text-transparent">
                  STEM Stories
                </h1>
                <p className="text-xs text-muted-foreground hidden sm:block">Where curiosity meets discovery</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-6">
              
              {/* Enhanced Search with better UX */}
              <div className="relative w-full max-w-md">
                <form onSubmit={handleSearchSubmit} className="w-full">
                  <div className="relative group w-full">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground z-10 transition-colors group-focus-within:text-stem-purple" />
                    <input
                      ref={searchInputRef}
                      type="text"
                      placeholder="Search STEM ideas..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      onFocus={() => {
                        setIsSearchFocused(true)
                        setShowSearchResults(true)
                      }}
                      onBlur={() => {
                        setTimeout(() => {
                          if (!searchTerm) {
                            setIsSearchFocused(false)
                            setShowSearchResults(false)
                          }
                        }, 200)
                      }}
                      className={`
                        w-full pl-10 pr-4 py-2 bg-background/80 backdrop-blur-sm border border-border/40 rounded-lg 
                        focus:outline-none focus:ring-2 focus:ring-stem-purple/50 focus:border-transparent
                        transition-all duration-300 placeholder:text-muted-foreground/70
                        hover:bg-background/80 hover:border-border/60
                        ${isSearchFocused ? 'w-80 shadow-lg ring-2 ring-stem-purple/30' : 'w-72'}
                      `}
                    />
                  </div>
                </form>
                
                {/* Enhanced Search Results Dropdown */}
                {showSearchResults && (searchTerm || isSearchFocused) && (
                  <div className="absolute top-full mt-2 w-full bg-background/95 backdrop-blur-xl border border-border/50 rounded-xl shadow-2xl overflow-hidden animate-in slide-in-from-top-2 duration-200">
                    {searchTerm ? (
                      <div className="p-4">
                        <div className="text-sm text-muted-foreground mb-3">Search results for "{searchTerm}"</div>
                        <div className="text-sm text-stem-purple cursor-pointer hover:text-stem-pink transition-colors">
                          Press Enter to search...
                        </div>
                      </div>
                    ) : (
                      <div className="p-4 max-h-80 overflow-y-auto">
                        <div className="text-sm font-medium mb-3 text-foreground">Quick suggestions</div>
                        {searchSuggestions.map((suggestion, i) => (
                          <button
                            key={i}
                            className="w-full text-left p-3 hover:bg-muted/50 rounded-lg transition-colors group"
                            onClick={() => setSearchTerm(suggestion.title)}
                          >
                            <div className="flex items-center justify-between">
                              <div className="font-medium text-sm group-hover:text-stem-purple transition-colors">
                                {suggestion.title}
                              </div>
                              {suggestion.trending && (
                                <span className="text-xs bg-stem-red/10 text-stem-red px-2 py-1 rounded-full">
                                  Trending
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">{suggestion.category}</div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Navigation Links with active states */}
              <div className="flex items-center space-x-1">
                {navLinks.map((link) => {
                  const IconComponent = link.icon
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`
                        flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 text-sm font-medium
                        relative overflow-hidden group
                        ${isActiveLink(link.href)
                          ? 'text-stem-purple bg-stem-purple/10 shadow-sm'
                          : 'text-foreground/80 hover:text-stem-purple hover:bg-muted/50'
                        }
                      `}
                    >
                      {IconComponent && <IconComponent className="w-4 h-4" />}
                      <span>{link.label}</span>
                      
                      {/* Active indicator */}
                      {isActiveLink(link.href) && (
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-stem-purple rounded-full" />
                      )}
                    </Link>
                  )
                })}
              </div>

return (
  <>
    {/* Enhanced navbar with scroll effects */}
    <nav className={navbarClasses.trim()}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex justify-between items-center transition-all duration-300 ${
          isScrolled ? 'py-2.5' : 'py-3'
        }`}>
          
          {/* Enhanced Logo with STEM colors */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative group">
              {/* Main logo */}
              <div className={`
                bg-gradient-to-br from-stem-purple to-stem-pink rounded-xl 
                flex items-center justify-center transition-all duration-300
                group-hover:scale-110 group-active:scale-95
                ${isScrolled ? 'w-9 h-9' : 'w-10 h-10'}
                shadow-lg group-hover:shadow-xl group-hover:shadow-stem-purple/30
              `}>
                <Heart className={`text-white ${isScrolled ? 'w-4 h-4' : 'w-5 h-5'}`} />
              </div>
              
              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-stem-purple to-stem-pink opacity-0 group-hover:opacity-30 blur-lg transition-all duration-500 -z-10" />
            </div>
            
            <div className={`transition-all duration-300 ${isScrolled ? 'scale-95 opacity-0 w-0 overflow-hidden sm:opacity-100 sm:w-auto sm:ml-2' : 'ml-2'}`}>
              <h1 className="text-xl font-bold bg-gradient-to-r from-stem-purple via-stem-pink to-stem-blue bg-clip-text text-transparent">
                STEM Stories
              </h1>
              <p className="text-xs text-muted-foreground hidden sm:block">Where curiosity meets discovery</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            
            {/* Enhanced Search with better UX */}
            <div className="relative w-full max-w-md">
              <form onSubmit={handleSearchSubmit} className="w-full">
                <div className="relative group w-full">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground z-10 transition-colors group-focus-within:text-stem-purple" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Search STEM ideas..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onFocus={() => {
                      setIsSearchFocused(true)
                      setShowSearchResults(true)
                    }}
                    onBlur={() => {
                      setTimeout(() => {
                        if (!searchTerm) {
                          setIsSearchFocused(false)
                          setShowSearchResults(false)
                        }
                      }, 200)
                    }}
                    className={`
                      w-full pl-10 pr-4 py-2 bg-background/80 backdrop-blur-sm border border-border/40 rounded-lg 
                      focus:outline-none focus:ring-2 focus:ring-stem-purple/50 focus:border-transparent
                      transition-all duration-300 placeholder:text-muted-foreground/70
                      hover:bg-background/80 hover:border-border/60
                      ${isSearchFocused ? 'w-80 shadow-lg ring-2 ring-stem-purple/30' : 'w-72'}
                    `}
                  />
                </div>
              </form>
              
              {/* Enhanced Search Results Dropdown */}
              {showSearchResults && (searchTerm || isSearchFocused) && (
                <div className="absolute top-full mt-2 w-full bg-background/95 backdrop-blur-xl border border-border/50 rounded-xl shadow-2xl overflow-hidden animate-in slide-in-from-top-2 duration-200">
                  {searchTerm ? (
                    <div className="p-4">
                      <div className="text-sm text-muted-foreground mb-3">Search results for "{searchTerm}"</div>
                      <div className="text-sm text-stem-purple cursor-pointer hover:text-stem-pink transition-colors">
                        Press Enter to search...
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 max-h-80 overflow-y-auto">
                      <div className="text-sm font-medium mb-3 text-foreground">Quick suggestions</div>
                      {searchSuggestions.map((suggestion, i) => (
                        <button
                          key={i}
                          className="w-full text-left p-3 hover:bg-muted/50 rounded-lg transition-colors group"
                          onClick={() => setSearchTerm(suggestion.title)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="font-medium text-sm group-hover:text-stem-purple transition-colors">
                              {suggestion.title}
                            </div>
                            {suggestion.trending && (
                              <span className="text-xs bg-stem-red/10 text-stem-red px-2 py-1 rounded-full">
                                Trending
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">{suggestion.category}</div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-background/50 backdrop-blur-sm z-40 lg:hidden animate-in fade-in duration-200"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}