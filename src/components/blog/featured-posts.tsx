"use client"
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { BlogPost, STEM_CATEGORIES } from '@/types/blog'
import { Heart, MessageCircle, Share2 } from 'lucide-react'
import { useState } from 'react'

// Mock data - replace with your actual data fetching
const MOCK_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of Quantum Computing',
    excerpt: 'Exploring the potential of quantum computing in solving complex problems.',
    slug: 'future-of-quantum-computing',
    content: '',
    coverImage: '/images/quantum-computing.jpg',
    category: 'physics',
    author: {
      name: 'Jane Smith',
      avatar: '/images/avatars/jane-smith.jpg',
      bio: 'Quantum Computing Researcher',
    },
    publishedAt: new Date('2025-08-20'),
    readTime: 8,
    tags: ['quantum', 'computing', 'future-tech'],
    likes: 124,
    comments: 23,
  },
  // Add more mock posts as needed
]

export function FeaturedPosts() {
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set())

  const toggleLike = (postId: string) => {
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

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6 text-stem-dark-blue dark:text-stem-pale-blue">
        Featured Stories
      </h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {MOCK_POSTS.map(post => {
          const category = STEM_CATEGORIES[post.category as keyof typeof STEM_CATEGORIES]
          const isLiked = likedPosts.has(post.id)
          
          return (
            <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-stem-blue/10 dark:bg-stem-dark-blue/30 relative">
                {category && (
                  <div className="absolute top-4 right-4 bg-white/90 dark:bg-stem-darker-blue/90 px-3 py-1 rounded-full text-xs font-medium flex items-center">
                    <category.icon className="h-3 w-3 mr-1" />
                    {category.name}
                  </div>
                )}
              </div>
              <CardHeader>
                <h3 className="font-bold text-lg text-stem-dark-blue dark:text-white line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-stem-gray-600 dark:text-stem-gray-300 line-clamp-2">
                  {post.excerpt}
                </p>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center text-sm text-stem-gray-500 dark:text-stem-gray-400">
                  <span>{post.readTime} min read</span>
                  <span className="mx-2">•</span>
                  <time dateTime={post.publishedAt.toISOString()}>
                    {post.publishedAt.toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </time>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between pt-0">
                <div className="flex space-x-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-stem-gray-500 hover:text-stem-blue dark:text-stem-gray-400 dark:hover:text-stem-pale-blue"
                    onClick={() => toggleLike(post.id)}
                  >
                    <Heart
                      className={cn('h-4 w-4 mr-1', {
                        'fill-red-500 text-red-500': isLiked,
                      })}
                    />
                    <span>{post.likes + (isLiked ? 1 : 0)}</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-stem-gray-500 hover:text-stem-blue dark:text-stem-gray-400 dark:hover:text-stem-pale-blue"
                  >
                    <MessageCircle className="h-4 w-4 mr-1" />
                    <span>{post.comments}</span>
                  </Button>
                </div>
                <Button variant="ghost" size="sm" className="text-stem-blue dark:text-stem-pale-blue">
                  <Share2 className="h-4 w-4 mr-1" />
                  Share
                </Button>
              </CardFooter>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
