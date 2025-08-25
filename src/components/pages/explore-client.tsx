// src/components/pages/explore-client.tsx - Client Component
'use client'

import { Suspense, lazy, useState } from 'react'
import { FloatingParticles } from '@/components/ui/floating-particles'
import { FilterBar } from '@/components/blog/filter-bar'
import { 
  Atom, 
  Calculator, 
  Code, 
  FlaskConical, 
  Microscope, 
  Zap 
} from 'lucide-react'

// Lazy load heavy components
const PostGrid = lazy(() => import('@/components/blog/post-grid').then(m => ({ default: m.PostGrid })))

const categories = [
  { id: 'physics', name: 'Physics', icon: Atom, color: 'from-blue-500 to-cyan-500', count: 156 },
  { id: 'biology', name: 'Biology', icon: Microscope, color: 'from-green-500 to-emerald-500', count: 203 },
  { id: 'chemistry', name: 'Chemistry', icon: FlaskConical, color: 'from-yellow-500 to-orange-500', count: 127 },
  { id: 'engineering', name: 'Engineering', icon: Zap, color: 'from-red-500 to-pink-500', count: 189 },
  { id: 'mathematics', name: 'Mathematics', icon: Calculator, color: 'from-purple-500 to-indigo-500', count: 98 },
  { id: 'computer_science', name: 'Computer Science', icon: Code, color: 'from-gray-700 to-gray-900', count: 245 }
]

// Filter options are now managed in the FilterBar component

export function ExploreClient() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedFilter, setSelectedFilter] = useState('recent')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchTerm, setSearchTerm] = useState('')
  // Scroll handling removed as it's now managed by the FilterBar

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 relative">
      {/* Background elements */}
      <div className="fixed inset-0 -z-10">
        <FloatingParticles />
      </div>

      {/* Sticky Filter Bar */}
      <FilterBar
        activeFilter={selectedFilter}
        onFilterChange={setSelectedFilter}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        searchQuery={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <main className="relative z-10 min-h-screen pt-4">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-stem-purple/5 to-stem-pink/5 border-b border-border/30">
          <div className="container mx-auto px-4 py-12 sm:py-16">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-stem-purple to-stem-pink mb-4">
                Explore STEM Knowledge
              </h1>
              <p className="text-lg text-muted-foreground">
                Discover the latest research, insights, and discussions across all STEM fields.
              </p>
            </div>
          </div>
        </div>

        {/* Category Grid */}
        <section className="py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
              {categories.map((category) => {
                const IconComponent = category.icon
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`p-6 rounded-2xl transition-all transform hover:scale-105 ${
                      selectedCategory === category.id
                        ? `bg-gradient-to-br ${category.color} text-white shadow-lg`
                        : 'bg-background/60 backdrop-blur border border-border/30 hover:bg-background/80'
                    }`}
                  >
                    <IconComponent className="w-8 h-8 mx-auto mb-3" />
                    <h3 className="font-semibold text-sm mb-1">{category.name}</h3>
                    <p className={`text-xs ${selectedCategory === category.id ? 'text-white/80' : 'text-muted-foreground'}`}>
                      {category.count} articles
                    </p>
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        {/* Content Grid */}
        <section className="py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground">
                {selectedCategory === 'all' ? 'All Posts' : `${selectedCategory} Posts`}
              </h2>
            </div>

            {/* Posts Grid/List */}
            <Suspense fallback={
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="bg-background/60 rounded-2xl overflow-hidden animate-pulse">
                    <div className="h-48 bg-muted/50" />
                    <div className="p-6 space-y-4">
                      <div className="h-4 bg-muted/50 rounded" />
                      <div className="h-6 bg-muted/50 rounded" />
                      <div className="h-16 bg-muted/30 rounded" />
                    </div>
                  </div>
                ))}
              </div>
            }>
              <PostGrid 
                category={selectedCategory} 
                filter={selectedFilter} 
                viewMode={viewMode}
                searchTerm={searchTerm}
              />
            </Suspense>
          </div>
        </section>
      </main>
    </div>
  )
}