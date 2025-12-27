import { NextRequest, NextResponse } from 'next/server'

// Simple in-memory rate limiter (for development)
// In production, use Upstash Redis: https://upstash.com/

interface RateLimitConfig {
  interval: number // Time window in milliseconds
  uniqueTokenPerInterval: number // Max requests per interval
}

class RateLimiter {
  private cache: Map<string, number[]> = new Map()

  async check(
    request: NextRequest,
    limit: number,
    token: string
  ): Promise<{ success: boolean; remaining: number; reset: number }> {
    const now = Date.now()
    const windowMs = 60 * 1000 // 1 minute window

    const tokenCount = this.cache.get(token) || []
    const validTokens = tokenCount.filter((timestamp) => now - timestamp < windowMs)

    if (validTokens.length >= limit) {
      const oldestTimestamp = Math.min(...validTokens)
      const reset = oldestTimestamp + windowMs

      return {
        success: false,
        remaining: 0,
        reset: Math.ceil((reset - now) / 1000),
      }
    }

    validTokens.push(now)
    this.cache.set(token, validTokens)

    // Cleanup old entries
    if (this.cache.size > 10000) {
      const entriesToDelete = Array.from(this.cache.keys()).slice(0, 1000)
      entriesToDelete.forEach((key) => this.cache.delete(key))
    }

    return {
      success: true,
      remaining: limit - validTokens.length,
      reset: Math.ceil(windowMs / 1000),
    }
  }
}

const limiter = new RateLimiter()

export async function rateLimit(
  request: NextRequest,
  limit: number = 10
): Promise<{
  success: boolean
  remaining: number
  reset: number
}> {
  // Get identifier from IP or user session
  const forwarded = request.headers.get('x-forwarded-for')
  const ip = forwarded ? forwarded.split(',')[0] : request.ip || 'anonymous'

  const token = `rate_limit:${ip}:${request.nextUrl.pathname}`

  return limiter.check(request, limit, token)
}

export function createRateLimitResponse(
  remaining: number,
  reset: number,
  message: string = 'Too many requests. Please try again later.'
): NextResponse {
  return NextResponse.json(
    { error: message },
    {
      status: 429,
      headers: {
        'X-RateLimit-Limit': '10',
        'X-RateLimit-Remaining': remaining.toString(),
        'X-RateLimit-Reset': reset.toString(),
        'Retry-After': reset.toString(),
      },
    }
  )
}

// Upstash Redis implementation (commented out - uncomment when ready)
/*
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
})

const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(10, '1 m'),
  analytics: true,
  prefix: '@upstash/ratelimit',
})

export async function rateLimit(
  request: NextRequest,
  limit: number = 10
): Promise<{
  success: boolean
  remaining: number
  reset: number
}> {
  const forwarded = request.headers.get('x-forwarded-for')
  const ip = forwarded ? forwarded.split(',')[0] : request.ip || 'anonymous'

  const { success, limit: maxLimit, remaining, reset } = await ratelimit.limit(
    `rate_limit:${ip}:${request.nextUrl.pathname}`
  )

  return {
    success,
    remaining,
    reset: Math.ceil((reset - Date.now()) / 1000),
  }
}
*/
