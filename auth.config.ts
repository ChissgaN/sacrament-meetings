import type { NextAuthConfig } from 'next-auth';

// Shared by auth.ts and proxy.ts. It holds no providers, so the proxy can use it
// without loading the database or bcrypt.
export const authConfig = {
  pages: {
    signIn: '/login',
  },
  // Vercel and `next start` sit behind a known host, so trust its Host header.
  trustHost: true,
  callbacks: {
    // The proxy matcher limits this to the leader routes, which need a signed-in
    // user. Returning false redirects to /login?callbackUrl=<the requested page>.
    authorized({ auth }) {
      return Boolean(auth?.user);
    },
  },
  providers: [],
} satisfies NextAuthConfig;
