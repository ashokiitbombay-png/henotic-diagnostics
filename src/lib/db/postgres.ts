import { Pool } from 'pg';

export interface PostgresQueryResult<T = Record<string, unknown>> {
  rows: T[];
  rowCount?: number | null;
}

export interface PostgresQueryRunner {
  query: <T = Record<string, unknown>>(
    sql: string,
    params?: unknown[],
  ) => Promise<PostgresQueryResult<T>>;
  end?: () => Promise<void>;
}

/**
 * Idempotent additive PostgreSQL DDL statements mirroring `deploy/gcp-vm/sql/006-ops-persistence.sql`.
 * All operational tables use the `ops_` prefix so they never collide with Payload CMS tables.
 */
export const OPS_SCHEMA_STATEMENTS: readonly string[] = [
  `CREATE TABLE IF NOT EXISTS ops_leads (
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
  )`,
  `CREATE INDEX IF NOT EXISTS ops_leads_created_at_idx ON ops_leads (created_at DESC)`,
  `CREATE INDEX IF NOT EXISTS ops_leads_phone_idx ON ops_leads (phone)`,
  `CREATE INDEX IF NOT EXISTS ops_leads_workflow_created_idx ON ops_leads (workflow_status, created_at DESC)`,
  `CREATE INDEX IF NOT EXISTS ops_leads_appointment_id_idx ON ops_leads (appointment_id)`,
  `CREATE INDEX IF NOT EXISTS ops_leads_pincode_idx ON ops_leads (pincode)`,
  `CREATE TABLE IF NOT EXISTS ops_payments (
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
  )`,
  `CREATE INDEX IF NOT EXISTS ops_payments_created_at_idx ON ops_payments (created_at DESC)`,
  `CREATE INDEX IF NOT EXISTS ops_payments_order_id_idx ON ops_payments (order_id)`,
  `CREATE INDEX IF NOT EXISTS ops_payments_payment_id_idx ON ops_payments (payment_id)`,
  `CREATE INDEX IF NOT EXISTS ops_payments_utr_reference_idx ON ops_payments (utr_reference)`,
  `CREATE INDEX IF NOT EXISTS ops_payments_status_idx ON ops_payments (status)`,
  `CREATE TABLE IF NOT EXISTS ops_inquiries (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL,
    source TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS ops_inquiries_created_at_idx ON ops_inquiries (created_at DESC)`,
  `CREATE INDEX IF NOT EXISTS ops_inquiries_email_idx ON ops_inquiries (email)`,
  `CREATE TABLE IF NOT EXISTS ops_staff_audit_logs (
    id TEXT PRIMARY KEY,
    actor_id TEXT NOT NULL,
    actor_role TEXT NOT NULL,
    action TEXT NOT NULL,
    target_collection TEXT NOT NULL,
    target_id TEXT NOT NULL,
    ip_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS ops_staff_audit_logs_created_at_idx ON ops_staff_audit_logs (created_at DESC)`,
  `CREATE INDEX IF NOT EXISTS ops_staff_audit_logs_action_idx ON ops_staff_audit_logs (action)`,
  `CREATE INDEX IF NOT EXISTS ops_staff_audit_logs_actor_role_idx ON ops_staff_audit_logs (actor_role)`,
  `CREATE INDEX IF NOT EXISTS ops_staff_audit_logs_target_id_idx ON ops_staff_audit_logs (target_id)`,
  `CREATE TABLE IF NOT EXISTS ops_prescriptions (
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
  )`,
  `CREATE INDEX IF NOT EXISTS ops_prescriptions_retention_active_idx ON ops_prescriptions (retention_expires_at) WHERE purged_at IS NULL`,
  `CREATE INDEX IF NOT EXISTS ops_prescriptions_created_at_idx ON ops_prescriptions (created_at DESC)`,
  `CREATE TABLE IF NOT EXISTS ops_patient_reports (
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
  )`,
  `CREATE INDEX IF NOT EXISTS ops_patient_reports_phone_date_idx ON ops_patient_reports (patient_phone, report_date DESC)`,
  `CREATE INDEX IF NOT EXISTS ops_patient_reports_lab_id_idx ON ops_patient_reports (lab_id)`,
  `CREATE INDEX IF NOT EXISTS ops_patient_reports_lead_id_idx ON ops_patient_reports (lead_id)`,
  `CREATE TABLE IF NOT EXISTS ops_webhook_deliveries (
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
  )`,
  `CREATE INDEX IF NOT EXISTS ops_webhook_deliveries_retry_idx ON ops_webhook_deliveries (status, next_attempt_at)`,
  `CREATE INDEX IF NOT EXISTS ops_webhook_deliveries_created_at_idx ON ops_webhook_deliveries (created_at DESC)`,
  `CREATE INDEX IF NOT EXISTS ops_webhook_deliveries_event_type_idx ON ops_webhook_deliveries (event_type)`,
  `CREATE TABLE IF NOT EXISTS ops_revoked_sessions (
    jti TEXT PRIMARY KEY,
    role TEXT NOT NULL,
    revoked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expires_at TIMESTAMPTZ NOT NULL,
    reason TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS ops_revoked_sessions_expires_idx ON ops_revoked_sessions (expires_at)`,
  `CREATE TABLE IF NOT EXISTS ops_security_events (
    id TEXT PRIMARY KEY,
    event_type TEXT NOT NULL,
    severity TEXT NOT NULL DEFAULT 'warn',
    ip_hash TEXT,
    route TEXT,
    actor_role TEXT,
    detail JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE INDEX IF NOT EXISTS ops_security_events_created_idx ON ops_security_events (created_at DESC)`,
  `CREATE INDEX IF NOT EXISTS ops_security_events_type_idx ON ops_security_events (event_type)`,
  `CREATE TABLE IF NOT EXISTS ops_web_vitals (
    id TEXT PRIMARY KEY,
    metric_name TEXT NOT NULL,
    value DOUBLE PRECISION NOT NULL,
    rating TEXT NOT NULL,
    route_group TEXT NOT NULL,
    pathname TEXT NOT NULL,
    device_type TEXT NOT NULL DEFAULT 'unknown',
    navigation_type TEXT,
    connection_type TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE INDEX IF NOT EXISTS ops_web_vitals_created_idx ON ops_web_vitals (created_at DESC)`,
  `CREATE INDEX IF NOT EXISTS ops_web_vitals_metric_route_idx ON ops_web_vitals (metric_name, route_group, created_at DESC)`,
];

const ERROR_LOG_THROTTLE_MS = 15_000;

let _pool: PostgresQueryRunner | null | undefined = undefined;
let _testOverride: PostgresQueryRunner | null | undefined = undefined;
let _schemaReadyPromise: Promise<void> | null = null;
let _lastPgErrorLogAt = 0;

function hasValidDatabaseUrl(): boolean {
  const raw = (process.env.DATABASE_URL || '').trim();
  return /^postgres(?:ql)?:\/\//i.test(raw);
}

/** Injects a mock SQL runner for unit tests without TCP connections. */
export function setPostgresPoolForTests(runner: PostgresQueryRunner | null | undefined): void {
  _testOverride = runner;
  _schemaReadyPromise = null;
}

/** Resets test overrides, cached pool reference, and schema initialization state. */
export function resetPostgresPoolForTests(): void {
  _testOverride = undefined;
  _pool = undefined;
  _schemaReadyPromise = null;
  _lastPgErrorLogAt = 0;
}

/** Returns true when a test runner is injected or `DATABASE_URL` points to PostgreSQL. */
export function isPostgresConfigured(): boolean {
  if (_testOverride !== undefined) return _testOverride !== null;
  return hasValidDatabaseUrl();
}

/** Returns the singleton pooled PostgreSQL runner, or `null` when unconfigured. */
export function getPostgresPool(): PostgresQueryRunner | null {
  if (_testOverride !== undefined) return _testOverride;
  if (_pool !== undefined) return _pool;

  if (!hasValidDatabaseUrl()) {
    _pool = null;
    return null;
  }

  const pool = new Pool({
    connectionString: (process.env.DATABASE_URL || '').trim(),
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 3_000,
  });

  pool.on('error', (err) => {
    const now = Date.now();
    if (now - _lastPgErrorLogAt >= ERROR_LOG_THROTTLE_MS) {
      _lastPgErrorLogAt = now;
      console.warn('[Postgres] Pool idle client error:', err?.message || String(err));
    }
  });

  _pool = pool as unknown as PostgresQueryRunner;
  return _pool;
}

/** Idempotently initializes all `ops_*` tables and indexes once per active runner. */
export async function ensureOpsSchema(runnerOverride?: PostgresQueryRunner): Promise<boolean> {
  const runner = runnerOverride ?? getPostgresPool();
  if (!runner) return false;

  if (runnerOverride) {
    for (const stmt of OPS_SCHEMA_STATEMENTS) {
      await runnerOverride.query(stmt);
    }
    return true;
  }

  if (!_schemaReadyPromise) {
    _schemaReadyPromise = (async () => {
      for (const stmt of OPS_SCHEMA_STATEMENTS) {
        await runner.query(stmt);
      }
    })().catch((err) => {
      _schemaReadyPromise = null;
      throw err;
    });
  }

  await _schemaReadyPromise;
  return true;
}

/** Sends a bounded-timeout `SELECT 1` probe. Returns `null` if PostgreSQL is unconfigured. */
export async function pingPostgres(timeoutMs = 1500): Promise<boolean | null> {
  const runner = getPostgresPool();
  if (!runner) return null;

  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      runner.query('SELECT 1 AS ok'),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error('PostgreSQL PING timeout')), timeoutMs);
      }),
    ]);
    return true;
  } catch {
    return false;
  } finally {
    if (timer) clearTimeout(timer);
  }
}
