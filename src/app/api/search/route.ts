import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { successResponse, errorResponse, serverErrorResponse } from '@/lib/api-response'
import { rateLimit, getClientIdentifier } from '@/lib/rate-limit'

// GET /api/search - Advanced search functionality
export async function GET(request: NextRequest) {
  try {
    // Rate limiting
    const identifier = getClientIdentifier(request)
    const rateLimitResult = await rateLimit(identifier, 'api:search')
    
    if (!rateLimitResult.success) {
      return errorResponse('Rate limit exceeded', 429)
    }

    const { searchParams } = new URL(request.url)
    const query = searchParams.get('q')
    const type = searchParams.get('type') || 'all' // posts, users, tags
    const page = parseInt(searchParams.get('page') || '1')
    const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 50)

    if (!query || query.length < 2) {
      return errorResponse('Search query must be at least 2 characters')
    }

    const results: any = {}

    if (type === 'all' || type === 'posts') {
      const posts = await prisma.post.findMany({
        where: {
          published: true,
          OR: [
            { title: { contains: query, mode: 'insensitive' } },
            { content: { contains: query, mode: 'insensitive' } },
            { excerpt: { contains: query, mode: 'insensitive' } },
            { tags: { some: { name: { contains: query, mode: 'insensitive' } } } },
          ]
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
          category: {
            select: {
              name: true,
              slug: true,
              icon: true,
              color: true,
            }
          },
          tags: {
            select: {
              name: true,
              slug: true,
              color: true,
            }
          },
          _count: {
            select: {
              likes: true,
              comments: true,
              views: true,
            }
          }
        },
        orderBy: [
          { featured: 'desc' },
          { views: 'desc' },
          { createdAt: 'desc' }
        ],
        skip: (page - 1) * limit,
        take: limit,
      })
      results.posts = posts
    }

    if (type === 'all' || type === 'users') {
      const users = await prisma.user.findMany({
        where: {
          OR: [
            { name: { contains: query, mode: 'insensitive' } },
            { username: { contains: query, mode: 'insensitive' } },
            { bio: { contains: query, mode: 'insensitive' } },
            { expertise: { has: query } },
          ]
        },
        select: {
          id: true,
          username: true,
          name: true,
          avatar: true,
          bio: true,
          expertise: true,
          _count: {
            select: {
              posts: { where: { published: true } },
              followers: true,
            }
          }
        },
        take: type === 'users' ? limit : 5,
      })
      results.users = users
    }

    if (type === 'all' || type === 'tags') {
      const tags = await prisma.tag.findMany({
        where: {
          name: { contains: query, mode: 'insensitive' }
        },
        include: {
          _count: {
            select: { posts: { where: { published: true } } }
          }
        },
        orderBy: {
          posts: { _count: 'desc' }
        },
        take: type === 'tags' ? limit : 10,
      })
      results.tags = tags
    }

    // Track search analytics
    await prisma.analytics.create({
      data: {
        event: 'search',
        properties: {
          query,
          type,
          resultsCount: {
            posts: results.posts?.length || 0,
            users: results.users?.length || 0,
            tags: results.tags?.length || 0,
          }
        },
        ipAddress: request.headers.get('x-forwarded-for') || request.ip,
        userAgent: request.headers.get('user-agent'),
      }
    })

    return successResponse(results)
  } catch (error) {
    console.error('Error performing search:', error)
    return serverErrorResponse()
  }
}
