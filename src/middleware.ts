import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { validateEnv } from '@/lib/env'

export function middleware(request: NextRequest) {
  if (process.env.NODE_ENV === 'development' || process.env.NODE_ENV === 'production') {
    try {
      validateEnv()
    } catch (error) {
      console.error('Environment validation failed:', error)
      return new NextResponse(
        JSON.stringify({ error: 'Server configuration error', details: error instanceof Error ? error.message : 'Unknown error' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      )
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!api/webhooks|_next/static|_next/image|favicon.ico|.*\\.png$).*)',
  ],
}