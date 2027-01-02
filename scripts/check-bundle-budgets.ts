import fs from 'node:fs';
import path from 'node:path';
import {
  DEFAULT_BUNDLE_THRESHOLDS,
  evaluateBundleBudgets,
} from '../src/lib/performance/bundle-budget';

function parseNumericArg(flag: string, fallback: number): number {
  const idx = process.argv.indexOf(flag);
  if (idx === -1 || idx + 1 >= process.argv.length) return fallback;
  const val = Number(process.argv[idx + 1]);
  return Number.isFinite(val) && val > 0 ? val : fallback;
}

function parseStringArg(flag: string, fallback: string): string {
  const idx = process.argv.indexOf(flag);
  if (idx === -1 || idx + 1 >= process.argv.length) return fallback;
  return process.argv[idx + 1];
}

const staticDir = parseStringArg('--dir', '.next/static');
const maxJsChunkGzipKb = parseNumericArg(
  '--max-js-kb',
  DEFAULT_BUNDLE_THRESHOLDS.maxJsChunkGzipKb,
);
const maxCssFileGzipKb = parseNumericArg(
  '--max-css-kb',
  DEFAULT_BUNDLE_THRESHOLDS.maxCssFileGzipKb,
);
const reportPath = parseStringArg(
  '--write-report',
  '.next/diagnostics/bundle-budget-report.json',
);
const outputJson = process.argv.includes('--json');

const report = evaluateBundleBudgets(staticDir, {
  maxJsChunkGzipKb,
  maxCssFileGzipKb,
});

try {
  const absReport = path.resolve(reportPath);
  fs.mkdirSync(path.dirname(absReport), { recursive: true });
  fs.writeFileSync(absReport, JSON.stringify(report, null, 2), 'utf8');
} catch {
  // Non-fatal if report path is read-only
}

if (outputJson) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log('=== Client Bundle Budget Report ===');
  console.log(
    `JS files: ${report.summary.jsFileCount} | Largest JS chunk: ${report.summary.largestJsChunkGzipKb} KB gzip (budget: ${report.thresholds.maxJsChunkGzipKb} KB) | Total JS: ${report.summary.totalJsGzipKb} KB gzip`,
  );
  console.log(
    `CSS files: ${report.summary.cssFileCount} | Largest CSS file: ${report.summary.largestCssFileGzipKb} KB gzip (budget: ${report.thresholds.maxCssFileGzipKb} KB) | Total CSS: ${report.summary.totalCssGzipKb} KB gzip`,
  );
  console.log('\nTop JS Chunks (gzip):');
  for (const chunk of report.topJsChunks) {
    console.log(`  - ${chunk.fileName}  raw=${chunk.rawKb} KB  gzip=${chunk.gzipKb} KB`);
  }
  console.log('\nTop CSS Files (gzip):');
  for (const css of report.topCssFiles) {
    console.log(`  - ${css.fileName}  raw=${css.rawKb} KB  gzip=${css.gzipKb} KB`);
  }
  if (report.violations.length > 0) {
    console.error('\nBundle Budget VIOLATIONS:');
    for (const v of report.violations) {
      console.error(`  [FAIL] ${v}`);
    }
  } else {
    console.log('\n[PASS] All bundle budgets and server-leak checks passed.');
  }
}

process.exit(report.ok ? 0 : 1);
