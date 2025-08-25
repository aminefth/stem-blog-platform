import { 
  Atom, 
  Beaker, 
  Calculator, 
  Cpu, 
  Microscope, 
  Zap,
  type LucideIcon 
} from 'lucide-react'

export interface Author {
  name: string
  avatar?: string
  bio?: string
  socialLinks?: SocialLinks
}

export interface SocialLinks {
  twitter?: string
  github?: string
  linkedin?: string
  website?: string
}

export interface Category {
  id: string
  name: string
  description?: string
  color?: string
  icon: LucideIcon
}

export interface BlogPost {
  id: string
  title: string
  excerpt: string
  slug: string
  content: string
  coverImage?: string
  category: string
  author: Author
  publishedAt: Date
  updatedAt?: Date
  readTime: number
  tags: string[]
  likes: number
  comments: number
  citations?: Citation[]
  featured?: boolean
  published?: boolean
}

export interface Citation {
  id: string
  title: string
  authors: string[]
  journal?: string
  year: number
  doi?: string
  url?: string
}

export interface Comment {
  id: string
  content: string
  author: Author
  createdAt: Date
  parentId?: string
  replies?: Comment[]
  likes: number
}

export interface PostMetadata {
  readTime: number
  wordCount: number
  publishedAt: Date
  updatedAt?: Date
  tags: string[]
  category: string
}

export const STEM_CATEGORIES = {
  science: {
    name: 'Science',
    icon: Microscope,
    color: 'bg-green-500'
  },
  technology: {
    name: 'Technology',
    icon: Cpu,
    color: 'bg-blue-500'
  },
  engineering: {
    name: 'Engineering',
    icon: Zap,
    color: 'bg-yellow-500'
  },
  mathematics: {
    name: 'Mathematics',
    icon: Calculator,
    color: 'bg-purple-500'
  },
  physics: {
    name: 'Physics',
    icon: Atom,
    color: 'bg-red-500'
  },
  chemistry: {
    name: 'Chemistry',
    icon: Beaker,
    color: 'bg-orange-500'
  }
} as const
