'use client';

import { useActionState } from 'react';
import { useSearchParams } from 'next/navigation';
import { authenticate } from '@/lib/auth-actions';

const inputClasses = 'w-full rounded-md border border-muted bg-surface px-3 py-2';

export default function LoginForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') ?? '/meetings';
  const [errorMessage, formAction, isPending] = useActionState(authenticate, null);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <input type="hidden" name="callbackUrl" value={callbackUrl} />
      <div>
        <label htmlFor="email" className="mb-1 block font-semibold">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          aria-describedby="login-error"
          className={inputClasses}
        />
      </div>
      <div>
        <label htmlFor="password" className="mb-1 block font-semibold">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          aria-describedby="login-error"
          className={inputClasses}
        />
      </div>
      <div id="login-error" aria-live="polite" aria-atomic="true">
        {errorMessage && <p className="font-semibold text-red-700">{errorMessage}</p>}
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="cursor-pointer rounded-md bg-primary px-4 py-2 font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
      >
        {isPending ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  );
}
