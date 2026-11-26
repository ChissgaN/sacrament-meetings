'use server';

import { AuthError } from 'next-auth';
import { signIn, signOut } from '@/auth';

/**
 * Keeps only the path of the callback URL. The proxy sends a full URL such as
 * http://host/meetings/new; dropping the origin means the login form can never
 * redirect to another site.
 */
function safeCallbackUrl(value: FormDataEntryValue | null): string {
  if (typeof value !== 'string' || !value) return '/meetings';
  try {
    const url = new URL(value, 'http://placeholder.invalid');
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return '/meetings';
  }
}

export async function authenticate(
  prevState: string | null,
  formData: FormData,
): Promise<string | null> {
  try {
    await signIn('credentials', {
      email: formData.get('email'),
      password: formData.get('password'),
      redirectTo: safeCallbackUrl(formData.get('callbackUrl')),
    });
    return null;
  } catch (error) {
    // A successful sign-in throws Next's redirect, which must be re-thrown.
    if (error instanceof AuthError) {
      return error.type === 'CredentialsSignin'
        ? 'Invalid email or password.'
        : 'Sign-in failed. Please try again.';
    }
    throw error;
  }
}

export async function signOutAction(): Promise<void> {
  await signOut({ redirectTo: '/' });
}
