import { NextRequest } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { updateProfileSchema } from '@/lib/validations/auth'
import { 
  successResponse, 
  validationErrorResponse, 
  unauthorizedResponse,
  serverErrorResponse 
} from '@/lib/api-response'
import { ZodError } from 'zod'

// GET /api/users - Get user profile
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return unauthorizedResponse()
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: {
        education: true,
        publications: true,
        _count: {
          select: {
            posts: { where: { published: true } },
            followers: true,
            following: true,
            likes: true,
          }
        }
      }
    })

    if (!user) {
      return notFoundResponse('User')
    }

    // Remove sensitive data
    const { accounts, sessions, ...safeUser } = user

    return successResponse(safeUser)
  } catch (error) {
    console.error('Error fetching user:', error)
    return serverErrorResponse()
  }
}

// PUT /api/users - Update user profile
export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return unauthorizedResponse()
    }

    const body = await request.json()
    const data = updateProfileSchema.parse(body)

    // Check if username is taken (if being updated)
    if (data.username) {
      const existingUser = await prisma.user.findFirst({
        where: {
          username: data.username,
          id: { not: session.user.id }
        }
      })

      if (existingUser) {
        return errorResponse('Username already taken')
      }
    }

    const user = await prisma.user.update({
      where: { id: session.user.id },
      data: {
        name: data.name,
        username: data.username,
        bio: data.bio,
        website: data.website,
        location: data.location,
        expertise: data.expertise,
      },
      select: {
        id: true,
        email: true,
        username: true,
        name: true,
        avatar: true,
        bio: true,
        website: true,
        location: true,
        expertise: true,
        createdAt: true,
        updatedAt: true,
      }
    })

    return successResponse(user, 'Profile updated successfully')
  } catch (error) {
    if (error instanceof ZodError) {
      return validationErrorResponse(error)
    }
    console.error('Error updating profile:', error)
    return serverErrorResponse()
  }
}
