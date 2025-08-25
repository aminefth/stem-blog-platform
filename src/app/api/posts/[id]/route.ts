import { NextRequest } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { updatePostSchema } from '@/lib/validations/post'
import { 
  successResponse, 
  errorResponse, 
  validationErrorResponse, 
  unauthorizedResponse,
  forbiddenResponse,
  notFoundResponse,
  serverErrorResponse 
} from '@/lib/api-response'
import { ZodError } from 'zod'

// GET /api/posts/[id] - Get single post
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    const post = await prisma.post.findUnique({
      where: { 
        OR: [
          { id: params.id },
          { slug: params.id }
        ]
      },
      include: {
        author: {
          select: {
            id: true,
            username: true,
            name: true,
            avatar: true,
            bio: true,
            expertise: true,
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
        citations: true,
        equations: true,
        codeBlocks: true,
        comments: {
          where: { parentId: null },
          include: {
            author: {
              select: {
                id: true,
                username: true,
                name: true,
                avatar: true,
              }
            },
            replies: {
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
                  select: { likes: true }
                }
              }
            },
            _count: {
              select: { likes: true }
            }
          },
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
        _count: {
          select: {
            likes: true,
            comments: true,
            bookmarks: true,
            views: true,
          }
        }
      }
    })

    if (!post) {
      return notFoundResponse('Post')
    }

    // Check if post is published or user is author
    if (!post.published && post.authorId !== session?.user?.id) {
      return forbiddenResponse()
    }

    // Track view (only for published posts)
    if (post.published) {
      await prisma.$transaction([
        prisma.post.update({
          where: { id: post.id },
          data: { views: { increment: 1 } }
        }),
        prisma.view.create({
          data: {
            postId: post.id,
            userId: session?.user?.id || null,
            ipAddress: request.headers.get('x-forwarded-for') || request.ip,
            userAgent: request.headers.get('user-agent'),
          }
        })
      ])
    }

    return successResponse(post)
  } catch (error) {
    console.error('Error fetching post:', error)
    return serverErrorResponse()
  }
}

// PUT /api/posts/[id] - Update post
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return unauthorizedResponse()
    }

    const body = await request.json()
    const data = updatePostSchema.parse({ ...body, id: params.id })

    // Check if post exists and user owns it
    const existingPost = await prisma.post.findUnique({
      where: { id: params.id },
      select: { authorId: true, slug: true }
    })

    if (!existingPost) {
      return notFoundResponse('Post')
    }

    if (existingPost.authorId !== session.user.id) {
      return forbiddenResponse()
    }

    // Generate new slug if title changed
    let slug = existingPost.slug
    if (data.title) {
      const newSlug = data.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
      
      if (newSlug !== existingPost.slug) {
        const slugExists = await prisma.post.findFirst({
          where: { 
            slug: newSlug,
            id: { not: params.id }
          }
        })
        slug = slugExists ? `${newSlug}-${Date.now()}` : newSlug
      }
    }

    // Calculate read time if content changed
    let readTime
    if (data.content) {
      const wordCount = data.content.split(/\s+/).length
      readTime = Math.ceil(wordCount / 200)
    }

    const post = await prisma.$transaction(async (tx) => {
      // Update the post
      const updatedPost = await tx.post.update({
        where: { id: params.id },
        data: {
          ...data,
          slug,
          readTime,
          publishedAt: data.published ? new Date() : undefined,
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
          tags: true,
        }
      })

      // Handle tags update
      if (data.tags) {
        // Remove existing tags
        await tx.post.update({
          where: { id: params.id },
          data: { tags: { set: [] } }
        })

        // Add new tags
        if (data.tags.length > 0) {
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
            where: { id: params.id },
            data: {
              tags: { connect: tagConnections }
            }
          })
        }
      }

      return updatedPost
    })

    return successResponse(post, 'Post updated successfully')
  } catch (error) {
    if (error instanceof ZodError) {
      return validationErrorResponse(error)
    }
    console.error('Error updating post:', error)
    return serverErrorResponse()
  }
}

// DELETE /api/posts/[id] - Delete post
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return unauthorizedResponse()
    }

    // Check if post exists and user owns it
    const post = await prisma.post.findUnique({
      where: { id: params.id },
      select: { authorId: true, title: true }
    })

    if (!post) {
      return notFoundResponse('Post')
    }

    if (post.authorId !== session.user.id) {
      return forbiddenResponse()
    }

    // Delete post (cascade will handle related data)
    await prisma.post.delete({
      where: { id: params.id }
    })

    return successResponse(null, 'Post deleted successfully')
  } catch (error) {
    console.error('Error deleting post:', error)
    return serverErrorResponse()
  }
}
