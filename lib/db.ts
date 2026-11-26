import { neon } from '@neondatabase/serverless';

// Created on first use so a missing DATABASE_URL fails with a clear message at
// request time instead of breaking module imports.
let client: ReturnType<typeof neon> | undefined;

export function getSql() {
  if (!client) {
    const url = process.env.DATABASE_URL;
    if (!url) {
      throw new Error('DATABASE_URL is not set. Add it to .env.local (see the Vercel Storage tab).');
    }
    client = neon(url);
  }
  return client;
}
