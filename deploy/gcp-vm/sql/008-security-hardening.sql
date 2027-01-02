-- Phase 4: Zero-Trust Security Hardening
-- Idempotent tables for cross-worker session revocation and hashed-IP abuse telemetry.

CREATE TABLE IF NOT EXISTS ops_revoked_sessions (
  jti TEXT PRIMARY KEY,
  role TEXT NOT NULL,
  revoked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL,
  reason TEXT
);

CREATE INDEX IF NOT EXISTS ops_revoked_sessions_expires_idx
  ON ops_revoked_sessions (expires_at);

CREATE TABLE IF NOT EXISTS ops_security_events (
  id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  severity TEXT NOT NULL DEFAULT 'warn',
  ip_hash TEXT,
  route TEXT,
  actor_role TEXT,
  detail JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS ops_security_events_created_idx
  ON ops_security_events (created_at DESC);

CREATE INDEX IF NOT EXISTS ops_security_events_type_idx
  ON ops_security_events (event_type);
