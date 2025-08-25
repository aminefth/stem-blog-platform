'use client'

import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'
import { Filter, List, Grid3X3, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface FilterBarProps {
  activeFilter: string
  onFilterChange: (filter: string) => void
  viewMode: 'grid' | 'list'
  onViewModeChange: (mode: 'grid' | 'list') => void
  searchQuery: string
  onSearchChange: (query: string) => void
  className?: string
}

export function FilterBar({
  activeFilter,
  onFilterChange,
  viewMode,
  onViewModeChange,
  searchQuery,
  onSearchChange,
  className,
}: FilterBarProps) {
  const filters = [
    { id: 'recent', name: 'Recent' },
    { id: 'popular', name: 'Popular' },
    { id: 'featured', name: 'Featured' },
    { id: 'following', name: 'Following' },
  ]

  return (
    <div className={cn("sticky top-16 z-30 bg-background/95 backdrop-blur-md border-b border-border/40 shadow-sm", className)}>
      {/* Add top spacing to account for fixed navbar */}
      <style jsx global>{`
        main {
          scroll-margin-top: 8rem; /* Adjust this value based on your navbar height */
        }
      `}</style>
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-3">
          {/* Search Bar */}
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search posts..."
              className="pl-10 w-full"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {/* View Toggle */}
            <div className="inline-flex items-center rounded-lg border p-1 bg-muted/50">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                className="h-8 px-2"
                onClick={() => onViewModeChange('grid')}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                className="h-8 px-2"
                onClick={() => onViewModeChange('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>

            {/* Filter Dropdown (for mobile) */}
            <div className="sm:hidden relative">
              <Button variant="outline" size="sm" className="h-9 gap-1">
                <Filter className="h-4 w-4" />
                <span>Filter</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center overflow-x-auto pb-1 hide-scrollbar">
          <div className="flex space-x-1">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => onFilterChange(filter.id)}
                className={cn(
                  "relative px-4 py-2 text-sm font-medium rounded-full transition-colors",
                  activeFilter === filter.id
                    ? "text-foreground"
                    : "text-muted-foreground hover:bg-muted/50"
                )}
              >
                {activeFilter === filter.id && (
                  <motion.span
                    layoutId="activeFilter"
                    className="absolute inset-0 bg-primary/10 rounded-full"
                    initial={false}
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 30,
                    }}
                  />
                )}
                <span className="relative z-10">{filter.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
