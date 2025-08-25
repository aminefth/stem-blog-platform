import { NextRequest } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { 
  successResponse, 
  unauthorizedResponse,
  notFoundResponse,
  serverErrorResponse 
} from '@/lib/api-response'
import { rateLimit, getClientIdentifier } from '@/lib/rate-limit'

// POST /api/posts/[id]/like - Like/unlike post
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Rate limiting
    const identifier = getClientIdentifier(request)
    const rateLimitResult = await rateLimit(identifier, 'user:like')
    
    if (!rateLimitResult.success) {
      return errorResponse('Rate limit exceeded', 429)
    }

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

    // Check if already liked
    const existingLike = await prisma.like.findUnique({
      where: {
        userId_postId: {
          userId: session.user.id,
          postId: params.id
        }
      }
    })

    let liked: boolean

    if (existingLike) {
      // Unlike
      await prisma.like.delete({
        where: { id: existingLike.id }
      })
      liked = false
    } else {
      // Like
      await prisma.like.create({
        data: {
          userId: session.user.id,
          postId: params.id
        }
      })
      liked = true
    }

    // Get updated like count
    const likeCount = await prisma.like.count({
      where: { postId: params.id }
    })

    return successResponse({ 
      liked, 
      likeCount 
    }, liked ? 'Post liked' : 'Post unliked')
  } catch (error) {
    console.error('Error toggling like:', error)
    return serverErrorResponse()
  }
}
