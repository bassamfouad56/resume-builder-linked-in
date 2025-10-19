import type { NextAuthConfig } from 'next-auth'

export const authConfig = {
  pages: {
    signIn: '/',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user
      const isOnDashboard = nextUrl.pathname.startsWith('/dashboard')
      const isOnEditor = nextUrl.pathname.startsWith('/editor')

      // Allow access to editor and dashboard without login (we're using localStorage)
      // This is optional - LinkedIn auth is just for importing data
      return true
    },
    async jwt({ token, user, account, profile }) {
      if (account && user) {
        return {
          ...token,
          accessToken: account.access_token,
          refreshToken: account.refresh_token,
          accessTokenExpires: account.expires_at ? account.expires_at * 1000 : 0,
          user,
        }
      }

      return token
    },
    async session({ session, token }) {
      session.user = token.user as any
      session.accessToken = token.accessToken as string
      return session
    },
  },
  providers: [], // Add providers in auth.ts
} satisfies NextAuthConfig
