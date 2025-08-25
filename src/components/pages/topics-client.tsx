
// ==========================================

// src/components/pages/topics-client.tsx - Client Component
'use client'


import { Button } from '@/components/ui/button'
import { FloatingParticles } from '@/components/ui/floating-particles'
import {
  ArrowRight,
  Atom,
  Brain,
  Calculator,
  Code,
  FlaskConical,
  Grid,
  List,
  Microscope,
  Rocket,
  Search,
  Star,
  Tag,
  TrendingUp,
  Users,
  Wrench,
  Zap
} from 'lucide-react'
import { useState } from 'react'

const mainCategories = [
  {
    id: 'physics',
    name: 'Physics',
    icon: Atom,
    color: 'from-blue-500 to-cyan-500',
    description: 'Understanding the fundamental laws of nature',
    postCount: 1247,
    subcategories: ['Quantum Physics', 'Astrophysics', 'Particle Physics', 'Condensed Matter', 'Optics', 'Thermodynamics']
  },
  {
    id: 'biology',
    name: 'Biology',
    icon: Microscope,
    color: 'from-green-500 to-emerald-500',
    description: 'Exploring life at all scales and complexities',
    postCount: 1892,
    subcategories: ['Molecular Biology', 'Genetics', 'Ecology', 'Microbiology', 'Neurobiology', 'Evolution']
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    icon: FlaskConical,
    color: 'from-yellow-500 to-orange-500',
    description: 'The science of matter and its interactions',
    postCount: 987,
    subcategories: ['Organic Chemistry', 'Inorganic Chemistry', 'Physical Chemistry', 'Biochemistry', 'Materials Science']
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    icon: Calculator,
    color: 'from-purple-500 to-indigo-500',
    description: 'The language of patterns and logical reasoning',
    postCount: 756,
    subcategories: ['Pure Mathematics', 'Applied Mathematics', 'Statistics', 'Topology', 'Number Theory', 'Cryptography']
  },
  {
    id: 'engineering',
    name: 'Engineering',
    icon: Wrench,
    color: 'from-red-500 to-pink-500',
    description: 'Applying science to solve real-world problems',
    postCount: 1445,
    subcategories: ['Mechanical Engineering', 'Electrical Engineering', 'Civil Engineering', 'Biomedical Engineering', 'Aerospace Engineering']
  },
  {
    id: 'computer_science',
    name: 'Computer Science',
    icon: Code,
    color: 'from-gray-700 to-blue-600',
    description: 'Computation, algorithms, and digital systems',
    postCount: 2134,
    subcategories: ['Artificial Intelligence', 'Machine Learning', 'Data Science', 'Cybersecurity', 'Software Engineering', 'Algorithms']
  },
  {
    id: 'neuroscience',
    name: 'Neuroscience',
    icon: Brain,
    color: 'from-pink-500 to-purple-600',
    description: 'Understanding the brain and nervous system',
    postCount: 634,
    subcategories: ['Cognitive Science', 'Neuroplasticity', 'Brain Imaging', 'Behavioral Neuroscience', 'Computational Neuroscience']
  },
  {
    id: 'space_science',
    name: 'Space Science',
    icon: Rocket,
    color: 'from-indigo-500 to-purple-500',
    description: 'Exploring the cosmos and space technology',
    postCount: 523,
    subcategories: ['Astronomy', 'Astrophysics', 'Planetary Science', 'Space Exploration', 'Cosmology', 'Astrobiology']
  }
]

const trendingTopics = [
  { name: 'Quantum Computing', count: 234, trend: '+45%' },
  { name: 'CRISPR Gene Editing', count: 189, trend: '+67%' },
  { name: 'Climate Change', count: 156, trend: '+23%' },
  { name: 'Artificial Intelligence', count: 298, trend: '+78%' },
  { name: 'Renewable Energy', count: 145, trend: '+34%' },
  { name: 'Space Exploration', count: 123, trend: '+29%' },
  { name: 'Biotechnology', count: 167, trend: '+51%' },
  { name: 'Nanotechnology', count: 98, trend: '+19%' },
]

const popularTags = [
  'research', 'breakthrough', 'innovation', 'discovery', 'experiment', 'theory', 'analysis', 'study',
  'technology', 'science', 'publication', 'peer-review', 'collaboration', 'methodology', 'data',
  'evidence', 'hypothesis', 'observation', 'measurement', 'simulation'
]

export function TopicsClient() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('popularity')

  const filteredCategories = mainCategories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    category.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    category.subcategories.some(sub => sub.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  return (
    <>
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-stem-pale-blue/10 via-background to-stem-pale-blue/5 dark:from-stem-dark-blue/20 dark:via-background dark:to-stem-darker-blue/10" />
        <div className="absolute inset-0 opacity-20 dark:opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 70%, rgb(var(--color-stem-purple)) 0%, transparent 50%),
                              radial-gradient(circle at 70% 30%, rgb(var(--color-stem-green)) 0%, transparent 50%),
                              radial-gradient(circle at 50% 50%, rgb(var(--color-stem-blue)) 0%, transparent 50%)`,
            filter: 'blur(70px)'
          }}
        />
      </div>

      <FloatingParticles />
 

      <main className="relative z-10 min-h-screen">
        {/* Hero Section */}
        <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <Tag className="w-12 h-12 text-stem-purple mr-4" />
              <h1 className="text-4xl md:text-6xl font-bold">
                <span className="bg-gradient-to-r from-stem-purple via-stem-blue to-stem-green bg-clip-text text-transparent">
                  Topics
                </span>
                <span className="text-foreground"> & Categories</span>
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Navigate through the vast landscape of STEM knowledge. Find exactly what you're looking for across all scientific disciplines.
            </p>

            {/* Search & Filters */}
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search topics, categories, or tags..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-background/80 backdrop-blur border border-border/50 rounded-2xl text-lg focus:outline-none focus:ring-2 focus:ring-stem-purple/50 transition-all"
                  />
                </div>
                <div className="flex items-center space-x-3">
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-4 bg-background/80 backdrop-blur border border-border/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-stem-purple/50"
                  >
                    <option value="popularity">Most Popular</option>
                    <option value="recent">Most Recent</option>
                    <option value="alphabetical">Alphabetical</option>
                    <option value="posts">Most Posts</option>
                  </select>
                  <div className="flex items-center border border-border/50 rounded-xl bg-background/80 backdrop-blur">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-3 ${viewMode === 'grid' ? 'bg-stem-purple text-white' : 'text-muted-foreground hover:text-foreground'} rounded-l-xl transition-all`}
                    >
                      <Grid className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-3 ${viewMode === 'list' ? 'bg-stem-purple text-white' : 'text-muted-foreground hover:text-foreground'} rounded-r-xl transition-all`}
                    >
                      <List className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Categories */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center">
              <Zap className="w-8 h-8 mr-3 text-stem-purple" />
              Main Categories
            </h2>

            <div className={viewMode === 'grid' 
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" 
              : "space-y-4"
            }>
              {filteredCategories.map((category) => {
                const IconComponent = category.icon
                return viewMode === 'grid' ? (
                  <div
                    key={category.id}
                    className="group bg-background/60 backdrop-blur border border-border/30 rounded-2xl p-6 hover:shadow-lg hover:shadow-stem-purple/10 transition-all cursor-pointer transform hover:-translate-y-1"
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-foreground">{category.postCount}</div>
                        <div className="text-xs text-muted-foreground">posts</div>
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-stem-purple transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {category.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {category.subcategories.slice(0, 3).map((sub, index) => (
                        <span key={index} className="px-2 py-1 bg-muted/50 text-xs rounded-md">
                          {sub}
                        </span>
                      ))}
                      {category.subcategories.length > 3 && (
                        <span className="px-2 py-1 text-xs text-muted-foreground">
                          +{category.subcategories.length - 3} more
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <Button variant="ghost" size="sm" className="text-stem-purple hover:text-stem-purple/80">
                        <ArrowRight className="w-4 h-4 ml-1" />
                        Explore
                      </Button>
                      <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                        <Users className="w-3 h-3" />
                        <span>2.4k</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    key={category.id}
                    className="bg-background/60 backdrop-blur border border-border/30 rounded-xl p-6 hover:shadow-md transition-all cursor-pointer"
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center`}>
                          <IconComponent className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-foreground">{category.name}</h3>
                          <p className="text-sm text-muted-foreground">{category.description}</p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {category.subcategories.slice(0, 4).map((sub, index) => (
                              <span key={index} className="px-2 py-1 bg-muted/50 text-xs rounded-md">
                                {sub}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-foreground">{category.postCount}</div>
                        <div className="text-xs text-muted-foreground">posts</div>
                        <Button variant="ghost" size="sm" className="mt-2">
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Trending & Popular Tags */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-muted/20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              
              {/* Trending Topics */}
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center">
                  <TrendingUp className="w-6 h-6 mr-3 text-orange-500" />
                  Trending Topics
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {trendingTopics.map((topic, index) => (
                    <div key={index} className="bg-background/60 backdrop-blur border border-border/30 rounded-xl p-4 hover:shadow-md transition-all cursor-pointer">
                      <h4 className="font-semibold text-foreground text-sm mb-1">{topic.name}</h4>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">{topic.count} posts</span>
                        <span className="text-xs font-medium text-green-500">{topic.trend}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Popular Tags */}
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center">
                  <Star className="w-6 h-6 mr-3 text-yellow-500" />
                  Popular Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {popularTags.map((tag, index) => (
                    <button
                      key={index}
                      className="px-3 py-2 bg-background/60 backdrop-blur border border-border/30 rounded-lg text-sm text-foreground hover:bg-stem-purple hover:text-white transition-all cursor-pointer"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}