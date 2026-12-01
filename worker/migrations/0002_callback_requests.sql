-- Call-back requests (owner, 2026-12-01: "leave your number and we'll call you").
-- A table of their own, so the requests table is left exactly as it is. Apply with:
--   npx wrangler d1 migrations apply monument-signs --local     (development)
--   npx wrangler d1 migrations apply monument-signs --remote    (production)

CREATE TABLE IF NOT EXISTS callbacks (
  id         TEXT PRIMARY KEY,
  reference  TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL,
  name       TEXT NOT NULL,
  phone      TEXT NOT NULL,
  fields     TEXT NOT NULL              -- every submitted field, as JSON
);
