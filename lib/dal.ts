import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import { auth } from '@/auth';

export interface CurrentUser {
  name: string;
  email: string;
}

/** Returns the signed-in bishopric member, or null. Reads the session cookie. */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  // Auth.js uses random values while reading the session, so mark this as
  // request-time work for Cache Components.
  await connection();
  const session = await auth();
  const email = session?.user?.email;
  return email ? { name: session.user?.name ?? email, email } : null;
}

/** Redirects to /login (and back here afterwards) when nobody is signed in. */
export async function requireUser(returnTo: string): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) {
    redirect(`/login?callbackUrl=${encodeURIComponent(returnTo)}`);
  }
  return user;
}
