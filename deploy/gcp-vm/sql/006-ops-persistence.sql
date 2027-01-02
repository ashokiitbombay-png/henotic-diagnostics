-- Phase 2: Idempotent additive PostgreSQL DDL for Henotic operational persistence.
-- Prefixed with `ops_` so tables never collide with Payload CMS Drizzle-managed collections.

CREATE TABLE IF NOT EXISTS ops_leads (
  id TEXT PRIMARY KEY,
  appointment_id TEXT,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  service TEXT NOT NULL,
  service_slug TEXT,
  email TEXT,
  city TEXT,
  location TEXT,
  pincode TEXT,
  workflow_status TEXT NOT NULL DEFAULT 'new',
  assigned_to TEXT,
  assigned_role TEXT,
  internal_notes TEXT,
  status TEXT NOT NULL,
  channel TEXT,
  price NUMERIC,
  utm_source TEXT,
  utm_campaign TEXT,
  payload JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL
);

CREATE INDEX IF NOT EXISTS ops_leads_created_at_idx ON ops_leads (created_at DESC);
CREATE INDEX IF NOT EXISTS ops_leads_phone_idx ON ops_leads (phone);
CREATE INDEX IF NOT EXISTS ops_leads_workflow_created_idx ON ops_leads (workflow_status, created_at DESC);
CREATE INDEX IF NOT EXISTS ops_leads_appointment_id_idx ON ops_leads (appointment_id);
CREATE INDEX IF NOT EXISTS ops_leads_pincode_idx ON ops_leads (pincode);

CREATE TABLE IF NOT EXISTS ops_payments (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL,
  payment_id TEXT NOT NULL,
  utr_reference TEXT,
  booking_ref TEXT,
  amount NUMERIC NOT NULL,
  currency TEXT NOT NULL DEFAULT 'INR',
  status TEXT NOT NULL,
  payment_method TEXT,
  patient_phone TEXT,
  verified_at TIMESTAMPTZ,
  verified_by TEXT,
  payload JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL
);

CREATE INDEX IF NOT EXISTS ops_payments_created_at_idx ON ops_payments (created_at DESC);
CREATE INDEX IF NOT EXISTS ops_payments_order_id_idx ON ops_payments (order_id);
CREATE INDEX IF NOT EXISTS ops_payments_payment_id_idx ON ops_payments (payment_id);
CREATE INDEX IF NOT EXISTS ops_payments_utr_reference_idx ON ops_payments (utr_reference);
CREATE INDEX IF NOT EXISTS ops_payments_status_idx ON ops_payments (status);

CREATE TABLE IF NOT EXISTS ops_inquiries (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  source TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL
);

CREATE INDEX IF NOT EXISTS ops_inquiries_created_at_idx ON ops_inquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS ops_inquiries_email_idx ON ops_inquiries (email);

CREATE TABLE IF NOT EXISTS ops_staff_audit_logs (
  id TEXT PRIMARY KEY,
  actor_id TEXT NOT NULL,
  actor_role TEXT NOT NULL,
  action TEXT NOT NULL,
  target_collection TEXT NOT NULL,
  target_id TEXT NOT NULL,
  ip_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL
);

CREATE INDEX IF NOT EXISTS ops_staff_audit_logs_created_at_idx ON ops_staff_audit_logs (created_at DESC);
CREATE INDEX IF NOT EXISTS ops_staff_audit_logs_action_idx ON ops_staff_audit_logs (action);
CREATE INDEX IF NOT EXISTS ops_staff_audit_logs_actor_role_idx ON ops_staff_audit_logs (actor_role);
CREATE INDEX IF NOT EXISTS ops_staff_audit_logs_target_id_idx ON ops_staff_audit_logs (target_id);

CREATE TABLE IF NOT EXISTS ops_prescriptions (
  filename TEXT PRIMARY KEY,
  original_name TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size_bytes INTEGER NOT NULL,
  sha256 TEXT NOT NULL,
  storage_backend TEXT NOT NULL,
  gcs_object_path TEXT,
  encrypted BOOLEAN NOT NULL DEFAULT TRUE,
  retention_expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL,
  purged_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS ops_prescriptions_retention_active_idx
  ON ops_prescriptions (retention_expires_at)
  WHERE purged_at IS NULL;
CREATE INDEX IF NOT EXISTS ops_prescriptions_created_at_idx ON ops_prescriptions (created_at DESC);
