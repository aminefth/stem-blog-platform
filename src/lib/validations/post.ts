import { z } from 'zod'

export const createPostSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title must be less than 200 characters'),
  content: z.string().min(1, 'Content is required'),
  excerpt: z.string().max(300, 'Excerpt must be less than 300 characters').optional(),
  coverImage: z.string().url('Invalid image URL').optional(),
  categoryId: z.string().min(1, 'Category is required'),
  tags: z.array(z.string()).max(10, 'Maximum 10 tags allowed').optional(),
  published: z.boolean().default(false),
  featured: z.boolean().default(false),
  metaTitle: z.string().max(60, 'Meta title must be less than 60 characters').optional(),
  metaDescription: z.string().max(160, 'Meta description must be less than 160 characters').optional(),
  citations: z.array(z.object({
    title: z.string().min(1, 'Citation title is required'),
    authors: z.array(z.string()),
    journal: z.string().optional(),
    year: z.number().int().min(1900).max(new Date().getFullYear() + 1).optional(),
    doi: z.string().optional(),
    url: z.string().url('Invalid citation URL').optional(),
  })).optional(),
  equations: z.array(z.object({
    latex: z.string().min(1, 'LaTeX equation is required'),
    label: z.string().optional(),
    caption: z.string().optional(),
  })).optional(),
  codeBlocks: z.array(z.object({
    language: z.string().min(1, 'Programming language is required'),
    code: z.string().min(1, 'Code is required'),
    filename: z.string().optional(),
    caption: z.string().optional(),
  })).optional(),
})

export const updatePostSchema = createPostSchema.partial().extend({
  id: z.string().min(1, 'Post ID is required'),
})

export const postQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
  author: z.string().optional(),
  published: z.boolean().optional(),
  featured: z.boolean().optional(),
  sortBy: z.enum(['createdAt', 'updatedAt', 'publishedAt', 'views', 'likes']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
})

export const commentSchema = z.object({
  content: z.string().min(1, 'Comment content is required').max(1000, 'Comment must be less than 1000 characters'),
  postId: z.string().min(1, 'Post ID is required'),
  parentId: z.string().optional(),
})

export const updateCommentSchema = z.object({
  id: z.string().min(1, 'Comment ID is required'),
  content: z.string().min(1, 'Comment content is required').max(1000, 'Comment must be less than 1000 characters'),
})

export type CreatePostInput = z.infer<typeof createPostSchema>
export type UpdatePostInput = z.infer<typeof updatePostSchema>
export type PostQueryInput = z.infer<typeof postQuerySchema>
export type CommentInput = z.infer<typeof commentSchema>
export type UpdateCommentInput = z.infer<typeof updateCommentSchema>
