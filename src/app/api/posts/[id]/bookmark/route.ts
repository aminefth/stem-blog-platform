import { NextRequest } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { 
  successResponse, 
  errorResponse,
  unauthorizedResponse,
  notFoundResponse,
  serverErrorResponse 
} from '@/lib/api-response'
import { rateLimit, getClientIdentifier } from '@/lib/rate-limit'

// POST /api/posts/[id]/bookmark - Bookmark/unbookmark post
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return unauthorizedResponse()
    }

    // Check if post exists
    const post = await prisma.post.findUnique({
      where: { id: params.id },
      select: { id: true, published: true }
    })

    if (!post || !post.published) {
      return notFoundResponse('Post')
    }

    // Check if already bookmarked
    const existingBookmark = await prisma.bookmark.findUnique({
      where: {
        userId_postId: {
          userId: session.user.id,
          postId: params.id
        }
      }
    })

    let bookmarked: boolean

    if (existingBookmark) {
      // Remove bookmark
      await prisma.bookmark.delete({
        where: { id: existingBookmark.id }
      })
      bookmarked = false
    } else {
      // Add bookmark
      await prisma.bookmark.create({
        data: {
          userId: session.user.id,
          postId: params.id
        }
      })
      bookmarked = true
    }

    return successResponse({ 
      bookmarked 
    }, bookmarked ? 'Post bookmarked' : 'Bookmark removed')
  } catch (error) {
    console.error('Error toggling bookmark:', error)
    return serverErrorResponse()
  }
}
