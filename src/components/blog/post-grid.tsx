// src/components/blog/post-grid.tsx - Complete and corrected version
'use client'

import { Button } from '@/components/ui/button'
import {
  BookOpen,
  Clock,
  Eye,
  Heart,
  MessageCircle,
  Share2,
  Star,
  TrendingUp,
  User
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

interface PostGridProps {
  category?: string
  filter?: string
  viewMode?: 'grid' | 'list'
  searchTerm?: string
  limit?: number
}

// Mock data - replace with your actual data fetching
const mockPosts = [
  {
    id: 1,
    title: 'Quantum Entanglement: Breaking the Distance Barrier',
    excerpt: 'Recent experiments demonstrate quantum entanglement over unprecedented distances, opening new possibilities for quantum communication networks.',
    content: 'Full content here...',
    author: {
      name: 'Dr. Sarah Chen',
      avatar: '/authors/sarah.jpg',
      title: 'Quantum Physicist'
    },
    category: 'physics',
    tags: ['quantum', 'entanglement', 'communication'],
    publishedAt: new Date('2024-01-15'),
    readingTime: 8,
    likes: 247,
    comments: 23,
    views: 1240,
    featured: true,
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=400&fit=crop'
  },
  {
    id: 2,
    title: 'CRISPR 3.0: The Next Generation of Gene Editing',
    excerpt: 'Enhanced precision and reduced off-target effects make the latest CRISPR technology safer and more effective than ever.',
    content: 'Full content here...',
    author: {
      name: 'Prof. Maria Rodriguez',
      avatar: '/authors/maria.jpg',
      title: 'Genetic Engineer'
    },
    category: 'biology',
    tags: ['CRISPR', 'gene-editing', 'biotechnology'],
    publishedAt: new Date('2024-01-12'),
    readingTime: 12,
    likes: 189,
    comments: 31,
    views: 892,
    featured: false,
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=400&fit=crop'
  },
  {
    id: 3,
    title: 'Sustainable Concrete: Building the Future Responsibly',
    excerpt: 'Revolutionary eco-friendly concrete alternatives reduce carbon footprint by 70% while maintaining structural integrity.',
    content: 'Full content here...',
    author: {
      name: 'Dr. James Park',
      avatar: '/authors/james.jpg',
      title: 'Materials Engineer'
    },
    category: 'engineering',
    tags: ['sustainability', 'materials', 'construction'],
    publishedAt: new Date('2024-01-10'),
    readingTime: 10,
    likes: 156,
    comments: 28,
    views: 634,
    featured: false,
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=400&fit=crop'
  },
  {
    id: 4,
    title: 'Neural Networks Explain Mathematical Intuition',
    excerpt: 'AI researchers discover how neural networks develop mathematical reasoning, shedding light on human cognitive processes.',
    content: 'Full content here...',
    author: {
      name: 'Dr. Elena Vasquez',
      avatar: '/authors/elena.jpg',
      title: 'AI Researcher'
    },
    category: 'computer_science',
    tags: ['AI', 'neural-networks', 'mathematics'],
    publishedAt: new Date('2024-01-08'),
    readingTime: 15,
    likes: 203,
    comments: 45,
    views: 1567,
    featured: true,
    image: 'https://images.unsplash.com/photo-1504567961542-e36fbc2fc4b1?w=800&h=400&fit=crop'
  },
  {
    id: 5,
    title: 'Fusion Energy: The 2024 Breakthrough Analysis',
    excerpt: 'Comprehensive analysis of recent fusion energy milestones and what they mean for clean energy future.',
    content: 'Full content here...',
    author: {
      name: 'Dr. Michael Kim',
      avatar: '/authors/michael.jpg',
      title: 'Nuclear Physicist'
    },
    category: 'physics',
    tags: ['fusion', 'energy', 'sustainability'],
    publishedAt: new Date('2024-01-05'),
    readingTime: 18,
    likes: 345,
    comments: 67,
    views: 2103,
    featured: true,
    image: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=800&h=400&fit=crop'
  },
  {
    id: 6,
    title: 'Biodegradable Plastics: Chemistry Meets Sustainability',
    excerpt: 'New polymer chemistry creates fully biodegradable plastics that break down in weeks, not centuries.',
    content: 'Full content here...',
    author: {
      name: 'Dr. Lisa Zhang',
      avatar: '/authors/lisa.jpg',
      title: 'Polymer Chemist'
    },
    category: 'chemistry',
    tags: ['polymers', 'sustainability', 'environment'],
    publishedAt: new Date('2024-01-03'),
    readingTime: 7,
    likes: 278,
    comments: 39,
    views: 945,
    featured: false,
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=400&fit=crop'
  }
]

const getCategoryColor = (category: string) => {
  const colors = {
    physics: 'from-blue-500 to-cyan-500',
    biology: 'from-green-500 to-emerald-500',
    chemistry: 'from-yellow-500 to-orange-500',
    mathematics: 'from-purple-500 to-indigo-500',
    engineering: 'from-red-500 to-pink-500',
    computer_science: 'from-gray-700 to-blue-600',
    neuroscience: 'from-pink-500 to-purple-600',
    space_science: 'from-indigo-500 to-purple-500'
  }
  return colors[category as keyof typeof colors] || 'from-stem-purple to-stem-pink'
}

const formatDate = (date: Date) => {
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  })
}

export function PostGrid({ 
  category = 'all', 
  filter = 'recent', 
  viewMode = 'grid',
  searchTerm = '',
  limit 
}: PostGridProps) {
  const [posts, setPosts] = useState(mockPosts)
  const [likedPosts, setLikedPosts] = useState(new Set<number>())
  const [loading, setLoading] = useState(false)

  // Filter and sort posts
  const filteredPosts = posts
    .filter(post => {
      // Category filter
      if (category !== 'all' && post.category !== category) return false
      
      // Search filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase()
        return (
          post.title.toLowerCase().includes(searchLower) ||
          post.excerpt.toLowerCase().includes(searchLower) ||
          post.tags.some(tag => tag.toLowerCase().includes(searchLower)) ||
          post.author.name.toLowerCase().includes(searchLower)
        )
      }
      
      return true
    })
    .sort((a, b) => {
      switch (filter) {
        case 'popular':
          return b.likes - a.likes
        case 'recent':
          return b.publishedAt.getTime() - a.publishedAt.getTime()
        case 'featured':
          return Number(b.featured) - Number(a.featured)
        case 'following':
          // Mock logic - in reality, filter by followed authors
          return b.views - a.views
        default:
          return b.publishedAt.getTime() - a.publishedAt.getTime()
      }
    })
    .slice(0, limit)

  const toggleLike = (postId: number) => {
    setLikedPosts(prev => {
      const newSet = new Set(prev)
      if (newSet.has(postId)) {
        newSet.delete(postId)
      } else {
        newSet.add(postId)
      }
      return newSet
    })
  }

  if (loading) {
    return (
      <div className={viewMode === 'grid' 
        ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" 
        : "space-y-6"
      }>
        {[...Array(6)].map((_, i) => (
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
    )
  }

  if (filteredPosts.length === 0) {
    return (
      <div className="text-center py-16">
        <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-6" />
        <h3 className="text-2xl font-semibold text-foreground mb-4">No posts found</h3>
        <p className="text-muted-foreground mb-8">
          {searchTerm 
            ? `No posts match "${searchTerm}". Try adjusting your search terms.`
            : 'No posts available for the selected filters.'
          }
        </p>
        <Button variant="outline">
          <TrendingUp className="w-4 h-4 mr-2" />
          Browse All Posts
        </Button>
      </div>
    )
  }

  return (
    <div className={viewMode === 'grid' 
      ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" 
      : "space-y-6"
    }>
      {filteredPosts.map((post) => (
        <article
          key={post.id}
          className={`group ${viewMode === 'grid' 
            ? 'bg-background/60 backdrop-blur border border-border/30 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-stem-purple/10 transform hover:-translate-y-2 transition-all duration-300'
            : 'bg-background/60 backdrop-blur border border-border/30 rounded-xl p-6 hover:shadow-lg transition-all'
          }`}
        >
          {viewMode === 'grid' ? (
            <>
              {/* Grid View */}
              <div className="relative overflow-hidden h-48">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  priority={post.featured}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 bg-gradient-to-r ${getCategoryColor(post.category)} text-white text-xs font-medium rounded-full capitalize`}>
                    {post.category.replace('_', ' ')}
                  </span>
                </div>
                {post.featured && (
                  <div className="absolute top-4 right-4">
                    <div className="bg-yellow-500 text-yellow-900 p-1 rounded-full">
                      <Star className="w-4 h-4 fill-current" />
                    </div>
                  </div>
                )}
                <div className="absolute bottom-4 right-4">
                  <div className="bg-black/50 text-white px-2 py-1 rounded text-xs backdrop-blur">
                    {formatDate(post.publishedAt)}
                  </div>
                </div>
              </div>

              <div className="p-6">
                <Link href={`/blog/${post.id}`}>
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-stem-purple transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                </Link>
                
                <p className="text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-muted/50 text-muted-foreground text-xs rounded-lg hover:bg-stem-purple/10 hover:text-stem-purple transition-colors cursor-pointer"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-stem-purple to-stem-pink rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{post.author.name}</p>
                      <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        <span>{post.readingTime} min read</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => toggleLike(post.id)}
                      className={`flex items-center space-x-1 transition-all ${
                        likedPosts.has(post.id)
                          ? 'text-red-500'
                          : 'text-muted-foreground hover:text-red-500'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${likedPosts.has(post.id) ? 'fill-current' : ''}`} />
                      <span className="text-sm">{post.likes + (likedPosts.has(post.id) ? 1 : 0)}</span>
                    </button>
                    <button className="flex items-center space-x-1 text-muted-foreground hover:text-blue-500 transition-colors">
                      <MessageCircle className="w-4 h-4" />
                      <span className="text-sm">{post.comments}</span>
                    </button>
                    <button className="text-muted-foreground hover:text-green-500 transition-colors">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* List View */}
              <div className="flex items-start space-x-6">
                <div className="relative flex-shrink-0 w-32 h-24 overflow-hidden rounded-xl">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {post.featured && (
                    <div className="absolute top-2 right-2">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className={`px-2 py-1 bg-gradient-to-r ${getCategoryColor(post.category)} text-white text-xs font-medium rounded capitalize`}>
                      {post.category.replace('_', ' ')}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {formatDate(post.publishedAt)}
                    </span>
                  </div>

                  <Link href={`/blog/${post.id}`}>
                    <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-stem-purple transition-colors">
                      {post.title}
                    </h3>
                  </Link>
                  
                  <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 bg-gradient-to-br from-stem-purple to-stem-pink rounded-full flex items-center justify-center">
                          <User className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-sm text-foreground">{post.author.name}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        <span>{post.readingTime} min</span>
                      </div>
                      <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                        <Eye className="w-3 h-3" />
                        <span>{post.views}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => toggleLike(post.id)}
                        className={`flex items-center space-x-1 transition-all ${
                          likedPosts.has(post.id)
                            ? 'text-red-500'
                            : 'text-muted-foreground hover:text-red-500'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${likedPosts.has(post.id) ? 'fill-current' : ''}`} />
                        <span className="text-sm">{post.likes + (likedPosts.has(post.id) ? 1 : 0)}</span>
                      </button>
                      <button className="flex items-center space-x-1 text-muted-foreground hover:text-blue-500 transition-colors">
                        <MessageCircle className="w-4 h-4" />
                        <span className="text-sm">{post.comments}</span>
                      </button>
                      <button className="text-muted-foreground hover:text-green-500 transition-colors">
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </article>
      ))}
    </div>
  )
}