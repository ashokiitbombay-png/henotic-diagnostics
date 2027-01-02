-- Phase 6: Core Web Vitals Real User Monitoring (RUM)
-- Idempotent table for first-party LCP, INP, CLS, FCP, and TTFB telemetry.

CREATE TABLE IF NOT EXISTS ops_web_vitals (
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
);

CREATE INDEX IF NOT EXISTS ops_web_vitals_created_idx
  ON ops_web_vitals (created_at DESC);

CREATE INDEX IF NOT EXISTS ops_web_vitals_metric_route_idx
  ON ops_web_vitals (metric_name, route_group, created_at DESC);
