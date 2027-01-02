import fs from 'node:fs';
import path from 'node:path';
import { isRedisConfigured, pingRedis } from '@/lib/cache/redis';
import { isPostgresConfigured, pingPostgres } from '@/lib/db/postgres';
import { listWebhookDeliveriesAsync } from '@/lib/webhook/outbound-dispatcher';
import { resolveOpsDataDir } from '@/lib/pseo/ops-summary';
import { getWebVitalsSummaryAsync } from '@/lib/performance/web-vitals-store';
import { listRecentSecurityEventsAsync } from '@/lib/security/abuse-telemetry';

const STALE_BACKUP_HOURS = 36;
const STALE_WORKER_HOURS = 36;

export const MIN_CWV_SLO_SAMPLES = 10;
export const CSP_VIOLATIONS_WARN_PER_HOUR = 15;
export const CSP_VIOLATIONS_CRITICAL_PER_HOUR = 50;

export interface DiskUsageSnapshot {
  totalGb: number;
  freeGb: number;
  usedPct: number;
  status: 'ok' | 'warn' | 'critical';
}

export interface BackupFileInfo {
  filename: string;
  sizeKb: number;
  modifiedAt: string;
  ageHours: number;
  stale: boolean;
}

export interface WorkerArtifactFreshness {
  exists: boolean;
  modifiedAt: string | null;
  ageHours: number | null;
  stale: boolean;
}

export interface SloAlert {
  code: string;
  severity: 'warn' | 'critical';
  message: string;
}

export interface SloEvaluation {
  status: 'healthy' | 'degraded' | 'critical';
  alerts: SloAlert[];
}

export interface SreTelemetrySummary {
  cwv: {
    windowHours: number;
    totalSamples: number;
    lcpP75: number | null;
    inpP75: number | null;
    clsP75: number | null;
    lcpSamples: number;
    inpSamples: number;
    clsSamples: number;
  };
  cspViolationsLastHour: number;
}

export interface SreResilienceSnapshot {
  disk: DiskUsageSnapshot | null;
  backups: {
    latestPgBackup: BackupFileInfo | null;
    latestLeadsBackup: BackupFileInfo | null;
  };
  workers: {
    coverageSnapshot: WorkerArtifactFreshness;
    pageStatus: WorkerArtifactFreshness;
    partnerExpiry: WorkerArtifactFreshness;
  };
  postgresConfigured: boolean;
  postgresPingOk: boolean | null;
  redisConfigured: boolean;
  redisPingOk: boolean | null;
  deadLetterWebhooks: number;
  telemetry: SreTelemetrySummary;
  slo: SloEvaluation;
}

/** Reads filesystem disk utilization via Node's built-in `fs.statfsSync`. */
export function getDiskUsageSnapshot(targetPath = process.cwd()): DiskUsageSnapshot | null {
  try {
    if (typeof fs.statfsSync !== 'function') return null;
    const stats = fs.statfsSync(targetPath);
    const totalBytes = Number(stats.blocks) * Number(stats.bsize);
    const freeBytes = Number(stats.bavail) * Number(stats.bsize);
    if (!Number.isFinite(totalBytes) || totalBytes <= 0) return null;

    const usedBytes = Math.max(0, totalBytes - freeBytes);
    const usedPct = Math.round((usedBytes / totalBytes) * 1000) / 10;
    const totalGb = Math.round((totalBytes / 1024 ** 3) * 10) / 10;
    const freeGb = Math.round((freeBytes / 1024 ** 3) * 10) / 10;
    const status: DiskUsageSnapshot['status'] =
      usedPct >= 90 ? 'critical' : usedPct >= 80 ? 'warn' : 'ok';

    return { totalGb, freeGb, usedPct, status };
  } catch {
    return null;
  }
}

function findLatestMatchingFile(dir: string, matcher: (name: string) => boolean): BackupFileInfo | null {
  try {
    if (!fs.existsSync(dir)) return null;
    const candidates = fs
      .readdirSync(dir)
      .filter(matcher)
      .map((name) => {
        const full = path.join(dir, name);
        const stat = fs.statSync(full);
        return { name, stat };
      })
      .filter((item) => item.stat.isFile())
      .sort((a, b) => b.stat.mtimeMs - a.stat.mtimeMs);

    if (candidates.length === 0) return null;
    const latest = candidates[0];
    const ageHours = Math.max(0, Math.round(((Date.now() - latest.stat.mtimeMs) / 3600_000) * 10) / 10);
    return {
      filename: latest.name,
      sizeKb: Math.round((latest.stat.size / 1024) * 10) / 10,
      modifiedAt: latest.stat.mtime.toISOString(),
      ageHours,
      stale: ageHours > STALE_BACKUP_HOURS,
    };
  } catch {
    return null;
  }
}

function resolveBackupDir(
  primaryEnvKey: 'PG_BACKUP_DIR' | 'BACKUP_DIR',
  secondaryEnvKey: 'BACKUP_DIR' | 'PG_BACKUP_DIR',
  backupDirOverride?: string,
): string {
  if (backupDirOverride) return path.resolve(backupDirOverride);

  const primary = (process.env[primaryEnvKey] || '').trim();
  if (primary) return path.resolve(primary);

  const secondary = (process.env[secondaryEnvKey] || '').trim();
  if (secondary) return path.resolve(secondary);

  const dataDir = (process.env.LEAD_DATA_DIR || '').trim();
  if (dataDir) {
    const siblingBackups = path.resolve(dataDir, '..', 'backups');
    if (fs.existsSync(siblingBackups)) return siblingBackups;
  }

  return path.join(process.cwd(), 'backups');
}

/** Inspects the backup directory for the latest PostgreSQL and leads backup archives. */
export function getLatestBackupSnapshot(backupDirOverride?: string): {
  latestPgBackup: BackupFileInfo | null;
  latestLeadsBackup: BackupFileInfo | null;
} {
  const pgBackupDir = resolveBackupDir('PG_BACKUP_DIR', 'BACKUP_DIR', backupDirOverride);
  const leadsBackupDir = resolveBackupDir('BACKUP_DIR', 'PG_BACKUP_DIR', backupDirOverride);

  return {
    latestPgBackup: findLatestMatchingFile(
      pgBackupDir,
      (name) => name.startsWith('postgres-') && name.endsWith('.dump'),
    ),
    latestLeadsBackup: findLatestMatchingFile(leadsBackupDir, (name) => name.startsWith('leads-')),
  };
}

function inspectArtifactFreshness(filePath: string): WorkerArtifactFreshness {
  try {
    if (!fs.existsSync(filePath)) {
      return { exists: false, modifiedAt: null, ageHours: null, stale: true };
    }
    const stat = fs.statSync(filePath);
    const ageHours = Math.max(0, Math.round(((Date.now() - stat.mtimeMs) / 3600_000) * 10) / 10);
    return {
      exists: true,
      modifiedAt: stat.mtime.toISOString(),
      ageHours,
      stale: ageHours > STALE_WORKER_HOURS,
    };
  } catch {
    return { exists: false, modifiedAt: null, ageHours: null, stale: true };
  }
}

/** Checks freshness of scheduled pSEO worker artifacts under `data/`. */
export function getWorkerFreshnessSnapshot(dataDirOverride?: string): {
  coverageSnapshot: WorkerArtifactFreshness;
  pageStatus: WorkerArtifactFreshness;
  partnerExpiry: WorkerArtifactFreshness;
} {
  const dataDir = dataDirOverride ? path.resolve(dataDirOverride) : resolveOpsDataDir();
  return {
    coverageSnapshot: inspectArtifactFreshness(path.join(dataDir, 'coverage-snapshot.json')),
    pageStatus: inspectArtifactFreshness(path.join(dataDir, 'page-status.json')),
    partnerExpiry: inspectArtifactFreshness(path.join(dataDir, 'partner-expiry-report.json')),
  };
}

/** Evaluates SRE SLO status (`healthy` | `degraded` | `critical`) with structured alerts. */
export function evaluateSloStatus(input: {
  diskUsedPct?: number | null;
  postgresConfigured: boolean;
  postgresPingOk: boolean | null;
  redisConfigured: boolean;
  redisPingOk: boolean | null;
  deadLetterWebhooks: number;
  latestPgBackupStale?: boolean;
  workerSnapshotsStale?: boolean;
  cwv?: {
    lcpP75: number | null;
    inpP75: number | null;
    clsP75: number | null;
    lcpSamples: number;
    inpSamples: number;
    clsSamples: number;
  };
  cspViolationsLastHour?: number;
}): SloEvaluation {
  const alerts: SloAlert[] = [];

  if (typeof input.diskUsedPct === 'number' && input.diskUsedPct >= 90) {
    alerts.push({
      code: 'DISK_CRITICAL',
      severity: 'critical',
      message: `Disk utilization critical at ${input.diskUsedPct}%.`,
    });
  } else if (typeof input.diskUsedPct === 'number' && input.diskUsedPct >= 80) {
    alerts.push({
      code: 'DISK_HIGH',
      severity: 'warn',
      message: `Disk utilization elevated at ${input.diskUsedPct}%.`,
    });
  }

  if (input.postgresConfigured && input.postgresPingOk === false) {
    alerts.push({
      code: 'POSTGRES_DOWN',
      severity: 'critical',
      message: 'PostgreSQL health ping failed.',
    });
  }

  if (input.redisConfigured && input.redisPingOk === false) {
    alerts.push({
      code: 'REDIS_DOWN',
      severity: 'warn',
      message: 'Redis health ping failed; running on degraded fallback.',
    });
  }

  if (input.deadLetterWebhooks > 0) {
    alerts.push({
      code: 'WEBHOOK_DLQ_NONEMPTY',
      severity: 'warn',
      message: `${input.deadLetterWebhooks} outbound webhook delivery(s) in dead-letter queue.`,
    });
  }

  if (input.latestPgBackupStale) {
    alerts.push({
      code: 'PG_BACKUP_STALE',
      severity: 'warn',
      message: 'Latest PostgreSQL backup is missing or older than 36 hours.',
    });
  }

  if (input.workerSnapshotsStale) {
    alerts.push({
      code: 'WORKERS_STALE',
      severity: 'warn',
      message: 'One or more scheduled pSEO worker snapshots are stale or missing.',
    });
  }

  if (input.cwv) {
    if (
      input.cwv.lcpSamples >= MIN_CWV_SLO_SAMPLES &&
      input.cwv.lcpP75 !== null
    ) {
      if (input.cwv.lcpP75 > 4000) {
        alerts.push({
          code: 'CWV_LCP_CRITICAL',
          severity: 'critical',
          message: `CWV p75 LCP critical at ${input.cwv.lcpP75}ms (${input.cwv.lcpSamples} samples).`,
        });
      } else if (input.cwv.lcpP75 > 2500) {
        alerts.push({
          code: 'CWV_LCP_DEGRADED',
          severity: 'warn',
          message: `CWV p75 LCP degraded at ${input.cwv.lcpP75}ms (${input.cwv.lcpSamples} samples).`,
        });
      }
    }

    if (
      input.cwv.inpSamples >= MIN_CWV_SLO_SAMPLES &&
      input.cwv.inpP75 !== null
    ) {
      if (input.cwv.inpP75 > 500) {
        alerts.push({
          code: 'CWV_INP_CRITICAL',
          severity: 'critical',
          message: `CWV p75 INP critical at ${input.cwv.inpP75}ms (${input.cwv.inpSamples} samples).`,
        });
      } else if (input.cwv.inpP75 > 200) {
        alerts.push({
          code: 'CWV_INP_DEGRADED',
          severity: 'warn',
          message: `CWV p75 INP degraded at ${input.cwv.inpP75}ms (${input.cwv.inpSamples} samples).`,
        });
      }
    }

    if (
      input.cwv.clsSamples >= MIN_CWV_SLO_SAMPLES &&
      input.cwv.clsP75 !== null
    ) {
      if (input.cwv.clsP75 > 0.25) {
        alerts.push({
          code: 'CWV_CLS_CRITICAL',
          severity: 'critical',
          message: `CWV p75 CLS critical at ${input.cwv.clsP75} (${input.cwv.clsSamples} samples).`,
        });
      } else if (input.cwv.clsP75 > 0.1) {
        alerts.push({
          code: 'CWV_CLS_DEGRADED',
          severity: 'warn',
          message: `CWV p75 CLS degraded at ${input.cwv.clsP75} (${input.cwv.clsSamples} samples).`,
        });
      }
    }
  }

  if (typeof input.cspViolationsLastHour === 'number') {
    if (input.cspViolationsLastHour >= CSP_VIOLATIONS_CRITICAL_PER_HOUR) {
      alerts.push({
        code: 'CSP_VIOLATION_SPIKE',
        severity: 'critical',
        message: `CSP violation spike: ${input.cspViolationsLastHour} violations in the last hour.`,
      });
    } else if (input.cspViolationsLastHour >= CSP_VIOLATIONS_WARN_PER_HOUR) {
      alerts.push({
        code: 'CSP_VIOLATION_SPIKE',
        severity: 'warn',
        message: `Elevated CSP violations: ${input.cspViolationsLastHour} violations in the last hour.`,
      });
    }
  }

  const hasCritical = alerts.some((a) => a.severity === 'critical');
  const hasWarn = alerts.some((a) => a.severity === 'warn');

  return {
    status: hasCritical ? 'critical' : hasWarn ? 'degraded' : 'healthy',
    alerts,
  };
}

/** Gathers a complete SRE resilience snapshot for `/api/health?deep=1` and `/api/admin/pseo-ops`. */
export async function getSreResilienceSnapshotAsync(opts?: {
  dataDir?: string;
  backupDir?: string;
}): Promise<SreResilienceSnapshot> {
  const disk = getDiskUsageSnapshot();
  const backups = getLatestBackupSnapshot(opts?.backupDir);
  const workers = getWorkerFreshnessSnapshot(opts?.dataDir);
  const postgresConfigured = isPostgresConfigured();
  const redisConfigured = isRedisConfigured();

  const [postgresPingOk, redisPingOk, dlqResult, vitalsSummary, securityEvents] = await Promise.all([
    pingPostgres(),
    pingRedis(),
    listWebhookDeliveriesAsync({ status: 'dead_letter', limit: 20 }).catch(() => ({
      deliveries: [],
      summary: { total: 0, delivered: 0, retrying: 0, pending: 0, deadLetter: 0 },
    })),
    getWebVitalsSummaryAsync({ windowHours: 24, limit: 500 }).catch(() => null),
    listRecentSecurityEventsAsync(200).catch(() => null),
  ]);

  const deadLetterWebhooks = dlqResult.summary?.deadLetter ?? 0;
  const workerSnapshotsStale =
    workers.coverageSnapshot.stale || workers.pageStatus.stale;
  const latestPgBackupStale = postgresConfigured
    ? !backups.latestPgBackup || backups.latestPgBackup.stale
    : false;

  const oneHourAgoMs = Date.now() - 3600_000;
  const cspViolationsLastHour = (securityEvents?.events ?? []).filter(
    (evt) => evt.eventType === 'csp_violation' && Date.parse(evt.createdAt) >= oneHourAgoMs,
  ).length;

  const lcpStats = vitalsSummary?.metrics?.LCP;
  const inpStats = vitalsSummary?.metrics?.INP;
  const clsStats = vitalsSummary?.metrics?.CLS;

  const telemetry: SreTelemetrySummary = {
    cwv: {
      windowHours: vitalsSummary?.windowHours ?? 24,
      totalSamples: vitalsSummary?.totalSamples ?? 0,
      lcpP75: lcpStats && lcpStats.count > 0 ? lcpStats.p75 : null,
      inpP75: inpStats && inpStats.count > 0 ? inpStats.p75 : null,
      clsP75: clsStats && clsStats.count > 0 ? clsStats.p75 : null,
      lcpSamples: lcpStats?.count ?? 0,
      inpSamples: inpStats?.count ?? 0,
      clsSamples: clsStats?.count ?? 0,
    },
    cspViolationsLastHour,
  };

  const slo = evaluateSloStatus({
    diskUsedPct: disk?.usedPct ?? null,
    postgresConfigured,
    postgresPingOk,
    redisConfigured,
    redisPingOk,
    deadLetterWebhooks,
    latestPgBackupStale,
    workerSnapshotsStale,
    cwv: {
      lcpP75: telemetry.cwv.lcpP75,
      inpP75: telemetry.cwv.inpP75,
      clsP75: telemetry.cwv.clsP75,
      lcpSamples: telemetry.cwv.lcpSamples,
      inpSamples: telemetry.cwv.inpSamples,
      clsSamples: telemetry.cwv.clsSamples,
    },
    cspViolationsLastHour,
  });

  return {
    disk,
    backups,
    workers,
    postgresConfigured,
    postgresPingOk,
    redisConfigured,
    redisPingOk,
    deadLetterWebhooks,
    telemetry,
    slo,
  };
}
