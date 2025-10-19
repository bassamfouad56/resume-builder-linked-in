import NextAuth from 'next-auth'
import { authConfig } from './auth.config'
import LinkedInProvider from 'next-auth/providers/linkedin'

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    LinkedInProvider({
      clientId: process.env.LINKEDIN_CLIENT_ID!,
      clientSecret: process.env.LINKEDIN_CLIENT_SECRET!,
      authorization: {
        params: {
          scope: 'openid profile email r_liteprofile r_emailaddress',
        },
      },
      issuer: 'https://www.linkedin.com',
      jwks_endpoint: 'https://www.linkedin.com/oauth/openid/jwks',
      profile(profile) {
        return {
          id: profile.sub,
          name: profile.name,
          email: profile.email,
          image: profile.picture,
        }
      },
    }),
  ],
})
