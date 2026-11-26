import NextAuth from 'next-auth';
import { authConfig } from './auth.config';

// Runs before the leader routes and redirects signed-out visitors to /login.
// The pages and Server Actions check the session again (lib/dal.ts), so this is
// a fast first gate rather than the only one.
const { auth } = NextAuth(authConfig);

export default auth;

export const config = {
  matcher: ['/meetings/new', '/meetings/:id/edit'],
};
