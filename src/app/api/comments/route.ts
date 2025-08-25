import { NextRequest } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { commentSchema } from '@/lib/validations/post'
import { 
  successResponse, 
  errorResponse,
  validationErrorResponse, 
  unauthorizedResponse,
  notFoundResponse,
  serverErrorResponse 
} from '@/lib/api-response'
import { rateLimit, getClientIdentifier } from '@/lib/rate-limit'
import { ZodError } from 'zod'

// POST /api/comments - Create new comment
export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const identifier = getClientIdentifier(request)
    const rateLimitResult = await rateLimit(identifier, 'api:comments')
    
    if (!rateLimitResult.success) {
      return errorResponse('Rate limit exceeded', 429)
    }

    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return unauthorizedResponse()
    }

    const body = await request.json()
    const data = commentSchema.parse(body)

    // Check if post exists and is published
    const post = await prisma.post.findUnique({
      where: { id: data.postId },
      select: { id: true, published: true }
    })

    if (!post || !post.published) {
      return notFoundResponse('Post')
    }

    // Check if parent comment exists (for replies)
    if (data.parentId) {
      const parentComment = await prisma.comment.findUnique({
        where: { id: data.parentId },
        select: { id: true, postId: true }
      })

      if (!parentComment || parentComment.postId !== data.postId) {
        return errorResponse('Invalid parent comment')
      }
    }

    const comment = await prisma.comment.create({
      data: {
        content: data.content,
        postId: data.postId,
        authorId: session.user.id,
        parentId: data.parentId,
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
        _count: {
          select: { likes: true, replies: true }
        }
      }
    })

    return successResponse(comment, 'Comment created successfully')
  } catch (error) {
    if (error instanceof ZodError) {
      return validationErrorResponse(error)
    }
    console.error('Error creating comment:', error)
    return serverErrorResponse()
  }
}
