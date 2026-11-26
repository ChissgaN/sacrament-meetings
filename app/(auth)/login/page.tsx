import type { Metadata } from 'next';
import { Suspense } from 'react';
import LoginForm from '@/components/LoginForm';

export const metadata: Metadata = {
  title: 'Sign in',
  description: 'Bishopric sign-in for managing the sacrament meeting schedule.',
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-4">
      <h1 className="text-3xl font-bold text-primary">Bishopric sign in</h1>
      <p className="text-muted">
        Sign in to create, edit, and delete meetings. Members can view and print programs without
        signing in.
      </p>
      {/* useSearchParams() reads the callbackUrl at request time. */}
      <Suspense fallback={<div className="h-72" aria-hidden="true" />}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
