import { getSql } from './db';

export interface UserRecord {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
}

export async function getUserByEmail(email: string): Promise<UserRecord | undefined> {
  const sql = getSql();
  const rows = (await sql`
    SELECT id, name, email, password_hash
    FROM users
    WHERE email = ${email.trim().toLowerCase()}`) as {
    id: number;
    name: string;
    email: string;
    password_hash: string;
  }[];

  const row = rows[0];
  return row
    ? { id: row.id, name: row.name, email: row.email, passwordHash: row.password_hash }
    : undefined;
}
