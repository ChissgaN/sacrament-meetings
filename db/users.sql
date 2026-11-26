-- Bishopric accounts for signing in. Passwords are stored only as bcrypt hashes.
-- Create accounts with a script or the SQL editor using a bcrypt hash; never store
-- plain-text passwords here.
CREATE TABLE IF NOT EXISTS users (
  id            SERIAL        PRIMARY KEY,
  name          VARCHAR(255)  NOT NULL,
  email         VARCHAR(255)  NOT NULL UNIQUE,
  password_hash TEXT          NOT NULL,
  created_at    TIMESTAMPTZ   NOT NULL DEFAULT now()
);
