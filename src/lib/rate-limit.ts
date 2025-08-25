import { Redis } from '@upstash/redis'
import { NextRequest } from 'next/server'

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
})

export interface RateLimitConfig {
  requests: number
  window: number // in seconds
}

export const rateLimitConfigs = {
  // API endpoints
  'api:posts': { requests: 100, window: 3600 }, // 100 requests per hour
  'api:auth': { requests: 10, window: 900 }, // 10 requests per 15 minutes
  'api:upload': { requests: 20, window: 3600 }, // 20 uploads per hour
  'api:search': { requests: 200, window: 3600 }, // 200 searches per hour
  'api:comments': { requests: 50, window: 3600 }, // 50 comments per hour
  
  // User actions
  'user:like': { requests: 100, window: 3600 }, // 100 likes per hour
  'user:follow': { requests: 20, window: 3600 }, // 20 follows per hour
  'user:publish': { requests: 5, window: 3600 }, // 5 posts per hour
} as const

export type RateLimitType = keyof typeof rateLimitConfigs

export async function rateLimit(
  identifier: string,
  type: RateLimitType
): Promise<{ success: boolean; remaining: number; resetTime: number }> {
  const config = rateLimitConfigs[type]
  const key = `rate_limit:${type}:${identifier}`
  const window = Math.floor(Date.now() / 1000 / config.window)
  const windowKey = `${key}:${window}`

  try {
    const current = await redis.incr(windowKey)
    
    if (current === 1) {
      await redis.expire(windowKey, config.window)
    }

    const remaining = Math.max(0, config.requests - current)
    const resetTime = (window + 1) * config.window

    return {
      success: current <= config.requests,
      remaining,
      resetTime,
    }
  } catch (error) {
    console.error('Rate limiting error:', error)
    // Fail open - allow request if Redis is down
    return {
      success: true,
      remaining: config.requests,
      resetTime: Date.now() / 1000 + config.window,
    }
  }
}

export function getClientIdentifier(request: NextRequest): string {
  // Try to get user ID from session/token first
  const userId = request.headers.get('x-user-id')
  if (userId) return `user:${userId}`

  // Fall back to IP address
  const forwarded = request.headers.get('x-forwarded-for')
  const ip = forwarded ? forwarded.split(',')[0] : request.ip || 'unknown'
  return `ip:${ip}`
}

export function rateLimitHeaders(result: Awaited<ReturnType<typeof rateLimit>>) {
  return {
    'X-RateLimit-Limit': rateLimitConfigs['api:posts'].requests.toString(),
    'X-RateLimit-Remaining': result.remaining.toString(),
    'X-RateLimit-Reset': result.resetTime.toString(),
  }
}
