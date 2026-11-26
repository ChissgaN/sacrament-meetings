import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { authConfig } from './auth.config';
import { getUserByEmail } from './lib/users-db';

const CredentialsSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

// Hash of a random value. It is compared when the email is unknown, so a wrong
// email and a wrong password take the same time and don't reveal which accounts exist.
const DUMMY_HASH = '$2b$12$FjzXVtOIwbKxnnAYZ09Bhu.xqKTIE.o2agQK60ZOCeEcKniqJgUrO';

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const parsed = CredentialsSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const user = await getUserByEmail(parsed.data.email);
        const passwordMatches = await bcrypt.compare(
          parsed.data.password,
          user?.passwordHash ?? DUMMY_HASH,
        );
        if (!user || !passwordMatches) return null;

        return { id: String(user.id), name: user.name, email: user.email };
      },
    }),
  ],
});
