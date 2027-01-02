import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

export interface BundleAssetStat {
  relativePath: string;
  fileName: string;
  rawBytes: number;
  gzipBytes: number;
  rawKb: number;
  gzipKb: number;
}

export interface BundleBudgetThresholds {
  maxJsChunkGzipKb: number;
  maxCssFileGzipKb: number;
}

export interface LeakedPackageFinding {
  file: string;
  pattern: string;
}

export interface BundleBudgetReport {
  ok: boolean;
  staticDir: string;
  thresholds: BundleBudgetThresholds;
  summary: {
    jsFileCount: number;
    cssFileCount: number;
    largestJsChunkGzipKb: number;
    totalJsGzipKb: number;
    largestCssFileGzipKb: number;
    totalCssGzipKb: number;
  };
  topJsChunks: BundleAssetStat[];
  topCssFiles: BundleAssetStat[];
  leakedPackages: LeakedPackageFinding[];
  violations: string[];
}

export const DEFAULT_BUNDLE_THRESHOLDS: BundleBudgetThresholds = {
  maxJsChunkGzipKb: 95,
  maxCssFileGzipKb: 65,
};

/**
 * Specific signatures that indicate an accidental server-only Node package
 * leaked into a client-side `.next/static` chunk.
 */
const SERVER_ONLY_LEAK_SIGNATURES: Array<{ label: string; regex: RegExp }> = [
  { label: 'pg', regex: /(?:require\(["']pg["']\)|from\s+["']pg["']|pg-connection-string|pg-protocol)/ },
  { label: 'ioredis', regex: /(?:require\(["']ioredis["']\)|from\s+["']ioredis["']|ReplyError.*Redis)/ },
  { label: 'mongodb', regex: /(?:require\(["']mongodb["']\)|from\s+["']mongodb["']|MongoServerError|MongoTopologyClosedError)/ },
  { label: 'nodemailer', regex: /(?:require\(["']nodemailer["']\)|from\s+["']nodemailer["']|SMTPConnection)/ },
  { label: 'node:child_process', regex: /(?:require\(["'](?:node:)?child_process["']\)|from\s+["']node:child_process["'])/ },
  { label: 'node:fs', regex: /(?:require\(["']node:fs["']\)|from\s+["']node:fs["'])/ },
];

function walkFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath));
    } else if (entry.isFile()) {
      results.push(fullPath);
    }
  }
  return results;
}

function toKb(bytes: number): number {
  return Math.round((bytes / 1024) * 10) / 10;
}

/**
 * Profiles `.js` and `.css` client build artifacts under `staticDir` (typically `.next/static`),
 * checks gzip size budgets, and scans JS chunks for accidental server-only module leaks.
 */
export function evaluateBundleBudgets(
  staticDir: string,
  thresholds: Partial<BundleBudgetThresholds> = {},
): BundleBudgetReport {
  const effective: BundleBudgetThresholds = {
    maxJsChunkGzipKb: thresholds.maxJsChunkGzipKb ?? DEFAULT_BUNDLE_THRESHOLDS.maxJsChunkGzipKb,
    maxCssFileGzipKb: thresholds.maxCssFileGzipKb ?? DEFAULT_BUNDLE_THRESHOLDS.maxCssFileGzipKb,
  };

  const resolvedDir = path.resolve(staticDir);
  if (!fs.existsSync(resolvedDir)) {
    return {
      ok: false,
      staticDir: resolvedDir,
      thresholds: effective,
      summary: {
        jsFileCount: 0,
        cssFileCount: 0,
        largestJsChunkGzipKb: 0,
        totalJsGzipKb: 0,
        largestCssFileGzipKb: 0,
        totalCssGzipKb: 0,
      },
      topJsChunks: [],
      topCssFiles: [],
      leakedPackages: [],
      violations: [`Static build directory does not exist: ${resolvedDir}`],
    };
  }

  const allFiles = walkFiles(resolvedDir);
  const jsStats: BundleAssetStat[] = [];
  const cssStats: BundleAssetStat[] = [];
  const leakedPackages: LeakedPackageFinding[] = [];

  for (const fullPath of allFiles) {
    const ext = path.extname(fullPath).toLowerCase();
    if (ext !== '.js' && ext !== '.css') continue;

    const buf = fs.readFileSync(fullPath);
    const gz = zlib.gzipSync(buf);
    const rel = path.relative(resolvedDir, fullPath).replace(/\\/g, '/');
    const stat: BundleAssetStat = {
      relativePath: rel,
      fileName: path.basename(fullPath),
      rawBytes: buf.length,
      gzipBytes: gz.length,
      rawKb: toKb(buf.length),
      gzipKb: toKb(gz.length),
    };

    if (ext === '.js') {
      jsStats.push(stat);
      const source = buf.toString('utf8');
      for (const sig of SERVER_ONLY_LEAK_SIGNATURES) {
        if (sig.regex.test(source)) {
          leakedPackages.push({ file: rel, pattern: sig.label });
        }
      }
    } else {
      cssStats.push(stat);
    }
  }

  jsStats.sort((a, b) => b.gzipBytes - a.gzipBytes);
  cssStats.sort((a, b) => b.gzipBytes - a.gzipBytes);

  const totalJsGzipBytes = jsStats.reduce((sum, s) => sum + s.gzipBytes, 0);
  const totalCssGzipBytes = cssStats.reduce((sum, s) => sum + s.gzipBytes, 0);
  const largestJsChunkGzipKb = jsStats[0]?.gzipKb ?? 0;
  const largestCssFileGzipKb = cssStats[0]?.gzipKb ?? 0;

  const violations: string[] = [];
  if (largestJsChunkGzipKb > effective.maxJsChunkGzipKb) {
    violations.push(
      `Largest JS chunk (${jsStats[0]?.fileName}: ${largestJsChunkGzipKb} KB gzip) exceeds budget of ${effective.maxJsChunkGzipKb} KB gzip.`,
    );
  }
  if (largestCssFileGzipKb > effective.maxCssFileGzipKb) {
    violations.push(
      `Largest CSS file (${cssStats[0]?.fileName}: ${largestCssFileGzipKb} KB gzip) exceeds budget of ${effective.maxCssFileGzipKb} KB gzip.`,
    );
  }
  for (const leak of leakedPackages) {
    violations.push(
      `Server-only package signature "${leak.pattern}" leaked into client chunk ${leak.file}.`,
    );
  }

  return {
    ok: violations.length === 0,
    staticDir: resolvedDir,
    thresholds: effective,
    summary: {
      jsFileCount: jsStats.length,
      cssFileCount: cssStats.length,
      largestJsChunkGzipKb,
      totalJsGzipKb: toKb(totalJsGzipBytes),
      largestCssFileGzipKb,
      totalCssGzipKb: toKb(totalCssGzipBytes),
    },
    topJsChunks: jsStats.slice(0, 10),
    topCssFiles: cssStats.slice(0, 5),
    leakedPackages,
    violations,
  };
}
