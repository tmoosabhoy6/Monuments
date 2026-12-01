-- Call-back requests (owner, 2026-12-01: "leave your number and we'll call you").
-- SQLite cannot change a CHECK constraint in place, so the requests table is rebuilt with
-- 'callback' allowed. A call-back request stores an empty email. Apply with:
--   npx wrangler d1 migrations apply monument-signs --local     (development)
--   npx wrangler d1 migrations apply monument-signs --remote    (production)

CREATE TABLE requests_new (
  id           TEXT PRIMARY KEY,
  reference    TEXT NOT NULL UNIQUE,
  type         TEXT NOT NULL CHECK (type IN ('quote', 'drawing', 'callback')),
  created_at   TEXT NOT NULL,
  name         TEXT NOT NULL,
  email        TEXT NOT NULL,
  phone        TEXT,
  organization TEXT,
  zip          TEXT,
  fields       TEXT NOT NULL,
  design       TEXT,
  files        TEXT NOT NULL DEFAULT '[]',
  lighting     INTEGER NOT NULL DEFAULT 0
);
INSERT INTO requests_new SELECT id, reference, type, created_at, name, email, phone, organization, zip, fields, design, files, lighting FROM requests;
DROP TABLE requests;
ALTER TABLE requests_new RENAME TO requests;
