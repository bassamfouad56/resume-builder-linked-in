import { auth } from '@/auth'

export default auth((req) => {
  // Optional: Add any middleware logic here
  // For now, we allow all routes since auth is optional
})

export const config = {
  // https://nextjs.org/docs/app/building-your-application/routing/middleware#matcher
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}
