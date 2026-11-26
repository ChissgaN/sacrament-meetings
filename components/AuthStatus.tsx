import Link from 'next/link';
import { getCurrentUser } from '@/lib/dal';
import { signOutAction } from '@/lib/auth-actions';

// Reads the session cookie, so the Header renders it inside <Suspense>.
export default async function AuthStatus() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <Link href="/login" className="font-semibold text-primary underline underline-offset-2">
        Bishopric sign in
      </Link>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-muted">Signed in as {user.name}</span>
      <form action={signOutAction}>
        <button
          type="submit"
          className="cursor-pointer rounded-md border border-primary px-3 py-1 font-semibold text-primary transition-colors hover:bg-primary-soft"
        >
          Sign out
        </button>
      </form>
    </div>
  );
}
