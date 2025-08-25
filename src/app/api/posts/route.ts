import { NextRequest } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { createPostSchema, postQuerySchema } from '@/lib/validations/post'
import { 
  successResponse, 
  errorResponse, 
  validationErrorResponse, 
  unauthorizedResponse,
  serverErrorResponse 
} from '@/lib/api-response'
import { rateLimit, getClientIdentifier } from '@/lib/rate-limit'
import { ZodError } from 'zod'

// GET /api/posts - Fetch posts with filtering and pagination
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = postQuerySchema.parse(Object.fromEntries(searchParams))

    const where: any = {}
    
    // Apply filters
    if (query.search) {
      where.OR = [
        { title: { contains: query.search, mode: 'insensitive' } },
        { content: { contains: query.search, mode: 'insensitive' } },
        { excerpt: { contains: query.search, mode: 'insensitive' } },
      ]
    }
    
    if (query.category) {
      where.category = { slug: query.category }
    }
    
    if (query.tags && query.tags.length > 0) {
      where.tags = {
        some: {
          slug: { in: query.tags }
        }
      }
    }
    
    if (query.author) {
      where.author = { username: query.author }
    }
    
    if (query.published !== undefined) {
      where.published = query.published
    }
    
    if (query.featured !== undefined) {
      where.featured = query.featured
    }

    // Count total for pagination
    const total = await prisma.post.count({ where })
    const totalPages = Math.ceil(total / query.limit)
    
    // Fetch posts
    const posts = await prisma.post.findMany({
      where,
      include: {
        author: {
          select: {
            id: true,
            username: true,
            name: true,
            avatar: true,
            bio: true,
          }
        },
        category: {
          select: {
            id: true,
            name: true,
            slug: true,
            icon: true,
            color: true,
          }
        },
        tags: {
          select: {
            id: true,
            name: true,
            slug: true,
            color: true,
          }
        },
        _count: {
          select: {
            likes: true,
            comments: true,
            bookmarks: true,
          }
        }
      },
      orderBy: {
        [query.sortBy]: query.sortOrder
      },
      skip: (query.page - 1) * query.limit,
      take: query.limit,
    })

    return successResponse(posts, undefined, {
      page: query.page,
      limit: query.limit,
      total,
      totalPages,
    })
  } catch (error) {
    if (error instanceof ZodError) {
      return validationErrorResponse(error)
    }
    console.error('Error fetching posts:', error)
    return serverErrorResponse()
  }
}

// POST /api/posts - Create new post
export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const identifier = getClientIdentifier(request)
    const rateLimitResult = await rateLimit(identifier, 'user:publish')
    
    if (!rateLimitResult.success) {
      return errorResponse('Rate limit exceeded', 429)
    }

    // Authentication
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return unauthorizedResponse()
    }

    // Validation
    const body = await request.json()
    const data = createPostSchema.parse(body)

    // Generate slug from title
    const slug = data.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
    
    // Check if slug exists
    const existingPost = await prisma.post.findUnique({
      where: { slug }
    })
    
    const finalSlug = existingPost 
      ? `${slug}-${Date.now()}` 
      : slug

    // Calculate read time (average 200 words per minute)
    const wordCount = data.content.split(/\s+/).length
    const readTime = Math.ceil(wordCount / 200)

    // Create post with related data
    const post = await prisma.$transaction(async (tx) => {
      // Create the post
      const newPost = await tx.post.create({
        data: {
          title: data.title,
          slug: finalSlug,
          content: data.content,
          excerpt: data.excerpt,
          coverImage: data.coverImage,
          published: data.published,
          featured: data.featured,
          categoryId: data.categoryId,
          authorId: session.user.id,
          metaTitle: data.metaTitle,
          metaDescription: data.metaDescription,
          readTime,
          publishedAt: data.published ? new Date() : null,
        },
        include: {
          author: {
            select: {
              id: true,
              username: true,
              name: true,
              avatar: true,
            }
          },
          category: true,
        }
      })

      // Handle tags
      if (data.tags && data.tags.length > 0) {
        const tagConnections = await Promise.all(
          data.tags.map(async (tagName) => {
            const tag = await tx.tag.upsert({
              where: { name: tagName },
              update: {},
              create: {
                name: tagName,
                slug: tagName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
              },
            })
            return { id: tag.id }
          })
        )

        await tx.post.update({
          where: { id: newPost.id },
          data: {
            tags: {
              connect: tagConnections,
            }
          }
        })
      }

      // Handle citations
      if (data.citations && data.citations.length > 0) {
        await tx.citation.createMany({
          data: data.citations.map(citation => ({
            ...citation,
            postId: newPost.id,
          }))
        })
      }

      // Handle equations
      if (data.equations && data.equations.length > 0) {
        await tx.equation.createMany({
          data: data.equations.map(equation => ({
            ...equation,
            postId: newPost.id,
          }))
        })
      }

      // Handle code blocks
      if (data.codeBlocks && data.codeBlocks.length > 0) {
        await tx.codeBlock.createMany({
          data: data.codeBlocks.map(codeBlock => ({
            ...codeBlock,
            postId: newPost.id,
          }))
        })
      }

      return newPost
    })

    return successResponse(post, 'Post created successfully')
  } catch (error) {
    if (error instanceof ZodError) {
      return validationErrorResponse(error)
    }
    console.error('Error creating post:', error)
    return serverErrorResponse()
  }
}
