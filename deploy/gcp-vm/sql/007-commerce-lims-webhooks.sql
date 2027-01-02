-- Phase 3: Idempotent additive PostgreSQL DDL for LIMS patient reports & durable webhook retries.
-- Prefixed with `ops_` so tables never collide with Payload CMS Drizzle-managed collections.

CREATE TABLE IF NOT EXISTS ops_patient_reports (
  id TEXT PRIMARY KEY,
  lab_id TEXT NOT NULL,
  lead_id TEXT,
  patient_phone TEXT NOT NULL,
  patient_name TEXT,
  test_name TEXT NOT NULL,
  category TEXT,
  doctor_name TEXT,
  location TEXT,
  report_date TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL DEFAULT 'Ready',
  pdf_filename TEXT,
  storage_backend TEXT,
  gcs_object_path TEXT,
  sha256 TEXT,
  biomarkers JSONB NOT NULL DEFAULT '[]'::jsonb,
  uploaded_by TEXT,
  created_at TIMESTAMPTZ NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL
);

CREATE INDEX IF NOT EXISTS ops_patient_reports_phone_date_idx ON ops_patient_reports (patient_phone, report_date DESC);
CREATE INDEX IF NOT EXISTS ops_patient_reports_lab_id_idx ON ops_patient_reports (lab_id);
CREATE INDEX IF NOT EXISTS ops_patient_reports_lead_id_idx ON ops_patient_reports (lead_id);

CREATE TABLE IF NOT EXISTS ops_webhook_deliveries (
  id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  target_url TEXT NOT NULL,
  payload JSONB NOT NULL,
  status TEXT NOT NULL,
  attempt_count INTEGER NOT NULL DEFAULT 0,
  max_attempts INTEGER NOT NULL DEFAULT 5,
  next_attempt_at TIMESTAMPTZ,
  last_http_status INTEGER,
  last_error TEXT,
  delivered_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL
);

CREATE INDEX IF NOT EXISTS ops_webhook_deliveries_retry_idx ON ops_webhook_deliveries (status, next_attempt_at);
CREATE INDEX IF NOT EXISTS ops_webhook_deliveries_created_at_idx ON ops_webhook_deliveries (created_at DESC);
CREATE INDEX IF NOT EXISTS ops_webhook_deliveries_event_type_idx ON ops_webhook_deliveries (event_type);
