// src/components/pages/trending-client.tsx
'use client'

import { Button } from '@/components/ui/button'
import { PostGrid } from '@/components/blog/post-grid'
import { CategoryNavigation } from '@/components/blog/category-navigation'
import { FloatingParticles } from '@/components/ui/floating-particles'
import {
  TrendingUp,
  Flame,
  Eye,
  MessageCircle,
  Heart,
  Clock,
  Users,
  Activity,
  BarChart3,
  Zap,
  Star,
  ArrowUp,
  Calendar,
  Filter
} from 'lucide-react'
import { useState } from 'react'

interface TrendingStats {
  totalViews: number
  activeUsers: number
  postsToday: number
  engagementRate: number
}

const trendingStats: TrendingStats = {
  totalViews: 125847,
  activeUsers: 3421,
  postsToday: 47,
  engagementRate: 87.3
}

const trendingCategories = [
  {
    name: 'AI & Machine Learning',
    posts: 234,
    growth: '+23%',
    color: 'from-blue-500 to-cyan-500',
    icon: '🤖'
  },
  {
    name: 'Quantum Physics',
    posts: 189,
    growth: '+18%',
    color: 'from-purple-500 to-indigo-500',
    icon: '⚛️'
  },
  {
    name: 'Biotechnology',
    posts: 156,
    growth: '+15%',
    color: 'from-green-500 to-emerald-500',
    icon: '🧬'
  },
  {
    name: 'Space Exploration',
    posts: 143,
    growth: '+12%',
    color: 'from-indigo-500 to-purple-500',
    icon: '🚀'
  },
  {
    name: 'Climate Science',
    posts: 127,
    growth: '+9%',
    color: 'from-teal-500 to-green-500',
    icon: '🌍'
  },
  {
    name: 'Renewable Energy',
    posts: 98,
    growth: '+7%',
    color: 'from-yellow-500 to-orange-500',
    icon: '⚡'
  }
]

const hotTopics = [
  { name: 'ChatGPT-4', mentions: 1247, trend: '+45%' },
  { name: 'CRISPR Gene Editing', mentions: 892, trend: '+32%' },
  { name: 'Fusion Energy', mentions: 756, trend: '+28%' },
  { name: 'Quantum Computing', mentions: 634, trend: '+24%' },
  { name: 'Mars Mission', mentions: 523, trend: '+19%' },
  { name: 'Neural Networks', mentions: 467, trend: '+16%' }
]

export function TrendingClient() {
  const [selectedFilter, setSelectedFilter] = useState('today')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const filterOptions = [
    { value: 'today', label: 'Today', icon: Calendar },
    { value: 'week', label: 'This Week', icon: BarChart3 },
    { value: 'month', label: 'This Month', icon: TrendingUp },
    { value: 'all', label: 'All Time', icon: Star }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-background/90">
      <FloatingParticles />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-gradient-to-r from-red-500 to-orange-500 p-3 rounded-2xl">
              <Flame className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent mb-6">
            Trending in STEM
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Discover what's hot in science and technology. From breakthrough research to viral discoveries, 
            stay ahead of the curve with the most engaging STEM content.
          </p>

          {/* Live Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div className="bg-background/60 backdrop-blur border border-border/30 rounded-2xl p-6">
              <div className="flex items-center justify-center mb-3">
                <Eye className="w-6 h-6 text-blue-500" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">
                {trendingStats.totalViews.toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Total Views</div>
            </div>
            
            <div className="bg-background/60 backdrop-blur border border-border/30 rounded-2xl p-6">
              <div className="flex items-center justify-center mb-3">
                <Users className="w-6 h-6 text-green-500" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">
                {trendingStats.activeUsers.toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Active Users</div>
            </div>
            
            <div className="bg-background/60 backdrop-blur border border-border/30 rounded-2xl p-6">
              <div className="flex items-center justify-center mb-3">
                <Activity className="w-6 h-6 text-purple-500" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">
                {trendingStats.postsToday}
              </div>
              <div className="text-sm text-muted-foreground">Posts Today</div>
            </div>
            
            <div className="bg-background/60 backdrop-blur border border-border/30 rounded-2xl p-6">
              <div className="flex items-center justify-center mb-3">
                <BarChart3 className="w-6 h-6 text-orange-500" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">
                {trendingStats.engagementRate}%
              </div>
              <div className="text-sm text-muted-foreground">Engagement</div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Categories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              🔥 Hottest Categories
            </h2>
            <p className="text-muted-foreground">
              See which STEM fields are generating the most buzz
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {trendingCategories.map((category, index) => (
              <div
                key={category.name}
                className="group bg-background/60 backdrop-blur border border-border/30 rounded-2xl p-6 hover:shadow-xl hover:shadow-stem-purple/10 transform hover:-translate-y-2 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="text-3xl">{category.icon}</div>
                  <div className="flex items-center space-x-1 text-green-500">
                    <ArrowUp className="w-4 h-4" />
                    <span className="text-sm font-medium">{category.growth}</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {category.name}
                </h3>
                
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">
                    {category.posts} posts
                  </span>
                  <div className={`w-12 h-2 bg-gradient-to-r ${category.color} rounded-full`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hot Topics */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              ⚡ Trending Topics
            </h2>
            <p className="text-muted-foreground">
              The most discussed topics in the STEM community right now
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {hotTopics.map((topic, index) => (
              <div
                key={topic.name}
                className="bg-background/60 backdrop-blur border border-border/30 rounded-xl p-4 hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      #{topic.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {topic.mentions.toLocaleString()} mentions
                    </p>
                  </div>
                  <div className="flex items-center space-x-1 text-green-500">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm font-medium">{topic.trend}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Controls */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-4 md:mb-0">
              Trending Posts
            </h2>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Filter by:</span>
              </div>
              
              <div className="flex items-center space-x-2">
                {filterOptions.map((option) => {
                  const IconComponent = option.icon
                  return (
                    <Button
                      key={option.value}
                      variant={selectedFilter === option.value ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedFilter(option.value)}
                      className="flex items-center space-x-2"
                    >
                      <IconComponent className="w-4 h-4" />
                      <span>{option.label}</span>
                    </Button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Category Navigation */}
          <div className="mb-8">
            <CategoryNavigation
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
          </div>

          {/* Trending Posts Grid */}
          <PostGrid
            category={selectedCategory}
            filter="popular"
            viewMode="grid"
            limit={12}
          />
        </div>
      </section>

      {/* Community Pulse */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-stem-purple/10 to-stem-pink/10">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            📊 Community Pulse
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Real-time insights into what the STEM community is reading, sharing, and discussing
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-background/60 backdrop-blur border border-border/30 rounded-2xl p-8">
              <Heart className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-foreground mb-2">47.2K</div>
              <div className="text-muted-foreground">Likes Today</div>
            </div>
            
            <div className="bg-background/60 backdrop-blur border border-border/30 rounded-2xl p-8">
              <MessageCircle className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-foreground mb-2">12.8K</div>
              <div className="text-muted-foreground">Comments Today</div>
            </div>
            
            <div className="bg-background/60 backdrop-blur border border-border/30 rounded-2xl p-8">
              <Zap className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-foreground mb-2">89.3K</div>
              <div className="text-muted-foreground">Shares Today</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
