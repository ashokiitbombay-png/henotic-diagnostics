/**
 * PostgreSQL advisory lock helper (`pg_try_advisory_lock` / `pg_advisory_unlock`)
 * with atomic exclusive lockfile + in-process mutex fallback for environments without
 * PostgreSQL (`DATABASE_URL` unset or `pg` driver unavailable).
 *
 * Also provides 100-tag batched `POST /api/revalidate` dispatch so large worker runs
 * never emit oversized webhook payloads.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export interface AdvisoryLockSqlRunner {
  query: (
    sql: string,
    params?: unknown[],
  ) => Promise<{ rows: Array<Record<string, unknown>> }>;
  end?: () => Promise<void>;
}

export interface WorkerLockOptions {
  /** Optional injected SQL runner (used in unit tests or pooled PG workers). */
  sqlRunner?: AdvisoryLockSqlRunner;
  /** Directory for fallback lockfiles when PostgreSQL is unavailable. */
  lockDir?: string;
  /** Max lockfile age before treating it as stale and reclaiming it (default 15m). */
  staleMs?: number;
  /** Explicit PostgreSQL connection string (defaults to `process.env.DATABASE_URL`). */
  databaseUrl?: string;
}

export type WorkerLockResult<T> =
  | { acquired: true; mode: 'postgres' | 'file'; lockKey: number; result: T }
  | { acquired: false; mode: 'postgres' | 'file'; lockKey: number; skipped: true };

const DEFAULT_STALE_MS = 15 * 60 * 1000;
const inProcessLocks = new Set<string>();

/**
 * Deterministic signed 32-bit FNV-1a integer hash suitable for PostgreSQL
 * `pg_try_advisory_lock($1)` / `pg_advisory_unlock($1)`.
 */
export function computeAdvisoryLockKey(lockName: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < lockName.length; i++) {
    hash ^= lockName.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash | 0;
}

async function createDefaultPostgresRunner(
  databaseUrl: string,
): Promise<AdvisoryLockSqlRunner | null> {
  try {
    // Dynamic runtime load so `pg` is never required by the Next.js frontend bundle.
    const dynamicImport = new Function('specifier', 'return import(specifier);') as (
      specifier: string,
    ) => Promise<Record<string, unknown>>;
    const pgMod = await dynamicImport('pg');
    const ClientCtor = pgMod.Client as
      | (new (opts: { connectionString: string }) => AdvisoryLockSqlRunner & {
          connect: () => Promise<void>;
        })
      | undefined;
    if (!ClientCtor) return null;
    const client = new ClientCtor({ connectionString: databaseUrl });
    await client.connect();
    return client;
  } catch {
    return null;
  }
}

function sanitiseLockFilename(lockName: string): string {
  return `${lockName.replace(/[^a-zA-Z0-9._-]+/g, '_')}.lock`;
}

function acquireFileLock(lockPath: string, staleMs: number): boolean {
  fs.mkdirSync(/*turbopackIgnore: true*/ path.dirname(lockPath), { recursive: true });

  const tryCreate = (): boolean => {
    try {
      const fd = fs.openSync(/*turbopackIgnore: true*/ lockPath, 'wx');
      try {
        fs.writeFileSync(
          fd,
          JSON.stringify({ pid: process.pid, acquiredAt: new Date().toISOString() }),
          'utf8',
        );
      } finally {
        fs.closeSync(fd);
      }
      return true;
    } catch (err) {
      const code = (err as NodeJS.ErrnoException)?.code;
      if (code === 'EEXIST') return false;
      throw err;
    }
  };

  if (tryCreate()) return true;

  // Check if existing lockfile is stale (crashed worker)
  try {
    const st = fs.statSync(/*turbopackIgnore: true*/ lockPath);
    if (Date.now() - st.mtimeMs > staleMs) {
      fs.unlinkSync(/*turbopackIgnore: true*/ lockPath);
      return tryCreate();
    }
  } catch {
    return tryCreate();
  }

  return false;
}

function releaseFileLock(lockPath: string): void {
  try {
    fs.unlinkSync(/*turbopackIgnore: true*/ lockPath);
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code && code !== 'ENOENT') {
      console.warn(`[WorkerLock] Failed to remove lockfile ${lockPath}:`, code);
    }
  }
}

/**
 * Executes `fn` under a mutually-exclusive worker advisory lock so overlapping
 * cron or webhook executions never race or deadlock on `PublishedPages` upserts.
 */
export async function withWorkerAdvisoryLock<T>(
  lockName: string,
  fn: () => Promise<T> | T,
  options: WorkerLockOptions = {},
): Promise<WorkerLockResult<T>> {
  const lockKey = computeAdvisoryLockKey(lockName);
  const databaseUrl = options.databaseUrl ?? process.env.DATABASE_URL;
  let ownedClient = false;
  let runner: AdvisoryLockSqlRunner | null = options.sqlRunner ?? null;

  if (!runner && databaseUrl && /^postgres(?:ql)?:\/\//i.test(databaseUrl)) {
    runner = await createDefaultPostgresRunner(databaseUrl);
    ownedClient = Boolean(runner);
  }

  // ── Path A: PostgreSQL advisory lock ───────────────────────────────────
  if (runner) {
    let acquired = false;
    try {
      const lockRes = await runner.query(
        'SELECT pg_try_advisory_lock($1) AS locked',
        [lockKey],
      );
      const rawLocked = lockRes.rows?.[0]?.locked;
      acquired = rawLocked === true || rawLocked === 't' || rawLocked === 1;
      if (!acquired) {
        return { acquired: false, mode: 'postgres', lockKey, skipped: true };
      }

      const result = await fn();
      return { acquired: true, mode: 'postgres', lockKey, result };
    } finally {
      if (acquired) {
        try {
          await runner.query('SELECT pg_advisory_unlock($1)', [lockKey]);
        } catch (unlockErr) {
          console.warn(
            `[WorkerLock] Failed to release PG advisory lock ${lockKey}:`,
            unlockErr instanceof Error ? unlockErr.message : String(unlockErr),
          );
        }
      }
      if (ownedClient && runner.end) {
        await runner.end().catch(() => undefined);
      }
    }
  }

  // ── Path B: Atomic exclusive lockfile + in-process mutex fallback ──────
  if (inProcessLocks.has(lockName)) {
    return { acquired: false, mode: 'file', lockKey, skipped: true };
  }

  const lockDir =
    options.lockDir ||
    process.env.WORKER_LOCK_DIR ||
    path.join(os.tmpdir(), 'henotic-worker-locks');
  const lockPath = path.join(lockDir, sanitiseLockFilename(lockName));
  const staleMs = options.staleMs ?? DEFAULT_STALE_MS;

  inProcessLocks.add(lockName);
  let fileLocked = false;
  try {
    fileLocked = acquireFileLock(lockPath, staleMs);
    if (!fileLocked) {
      return { acquired: false, mode: 'file', lockKey, skipped: true };
    }
    const result = await fn();
    return { acquired: true, mode: 'file', lockKey, result };
  } finally {
    if (fileLocked) {
      releaseFileLock(lockPath);
    }
    inProcessLocks.delete(lockName);
  }
}

/** Splits an array into fixed-size chunks (default 100 for `/api/revalidate`). */
export function chunkTags<T>(items: readonly T[], chunkSize = 100): T[][] {
  const safeSize = Math.max(1, Math.floor(chunkSize));
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += safeSize) {
    chunks.push(items.slice(i, i + safeSize));
  }
  return chunks;
}

/** Deduplicates, trims, and batches revalidation tags into chunks of 100. */
export function chunkRevalidateTags(tags: readonly string[], chunkSize = 100): string[][] {
  const unique = Array.from(
    new Set(tags.map((t) => (typeof t === 'string' ? t.trim() : '')).filter(Boolean)),
  );
  return chunkTags(unique, chunkSize);
}

/**
 * Posts revalidation tags to `/api/revalidate` sequentially in batches of 100.
 */
export async function postRevalidateTagsBatched(
  tags: readonly string[],
  options: {
    siteUrl: string;
    secret: string;
    chunkSize?: number;
    fetchImpl?: typeof fetch;
  },
): Promise<{ totalTags: number; batchesSent: number; statuses: number[] }> {
  const batches = chunkRevalidateTags(tags, options.chunkSize ?? 100);
  const fetchFn = options.fetchImpl ?? fetch;
  const endpoint = `${options.siteUrl.replace(/\/+$/, '')}/api/revalidate`;
  const statuses: number[] = [];

  for (const batch of batches) {
    const res = await fetchFn(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-revalidate-secret': options.secret,
      },
      body: JSON.stringify({ secret: options.secret, tags: batch }),
    });
    statuses.push(res.status);
  }

  return {
    totalTags: batches.reduce((sum, b) => sum + b.length, 0),
    batchesSent: batches.length,
    statuses,
  };
}
