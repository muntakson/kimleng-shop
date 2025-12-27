import { type NextRequest, NextResponse } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'
import { rateLimit, createRateLimitResponse } from '@/lib/rate-limit'
import createMiddleware from 'next-intl/middleware'
import { locales, defaultLocale } from './i18n'

// Create the i18n middleware
const intlMiddleware = createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'as-needed' // Don't add locale prefix for default locale
})

export async function middleware(request: NextRequest) {
  // Apply rate limiting to API routes
  if (request.nextUrl.pathname.startsWith('/api/')) {
    // Different limits for different endpoints
    let limit = 60 // default: 60 requests per minute

    if (request.nextUrl.pathname.includes('/auth/')) {
      limit = 5 // stricter for auth endpoints
    } else if (
      request.method === 'POST' ||
      request.method === 'PUT' ||
      request.method === 'DELETE'
    ) {
      limit = 30 // stricter for write operations
    }

    const rateLimitResult = await rateLimit(request, limit)

    if (!rateLimitResult.success) {
      return createRateLimitResponse(
        rateLimitResult.remaining,
        rateLimitResult.reset
      )
    }

    // Add rate limit headers to response
    const response = await updateSession(request)
    response.headers.set('X-RateLimit-Limit', limit.toString())
    response.headers.set(
      'X-RateLimit-Remaining',
      rateLimitResult.remaining.toString()
    )
    response.headers.set(
      'X-RateLimit-Reset',
      rateLimitResult.reset.toString()
    )

    return response
  }

  // Apply i18n middleware for non-API routes
  const intlResponse = intlMiddleware(request)

  // Update session with i18n response
  return await updateSession(request, intlResponse)
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
