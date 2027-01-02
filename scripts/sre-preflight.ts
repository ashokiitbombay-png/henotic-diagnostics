import fs from 'node:fs';
import path from 'node:path';
import { readPseoOpsSnapshot } from '../src/lib/pseo/ops-summary';
import { getDiskUsageSnapshot } from '../src/lib/sre/resilience';

const DEPLOY_DIR = path.resolve('deploy/gcp-vm');
const SQL_DIR = path.join(DEPLOY_DIR, 'sql');

function collectTargets(): string[] {
  const files: string[] = [];
  if (fs.existsSync(DEPLOY_DIR)) {
    for (const entry of fs.readdirSync(DEPLOY_DIR)) {
      if (entry.endsWith('.sh') || entry === 'nginx-henotic.conf') {
        files.push(path.join(DEPLOY_DIR, entry));
      }
    }
  }
  if (fs.existsSync(SQL_DIR)) {
    for (const entry of fs.readdirSync(SQL_DIR)) {
      if (entry.endsWith('.sql')) {
        files.push(path.join(SQL_DIR, entry));
      }
    }
  }
  return files.sort();
}

const targets = collectTargets();
const crlfViolations: string[] = [];

for (const file of targets) {
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes('\r')) {
    crlfViolations.push(path.relative(process.cwd(), file).replace(/\\/g, '/'));
  }
}

const disk = getDiskUsageSnapshot();
const ops = readPseoOpsSnapshot();

console.log('=== SRE Preflight Summary ===');
console.log(`Checked ${targets.length} deploy/SQL/Nginx file(s) for Unix LF line endings.`);
if (disk) {
  console.log(
    `Disk: ${disk.freeGb} GB free / ${disk.totalGb} GB total (${disk.usedPct}% used — ${disk.status})`,
  );
}
console.log(
  `pSEO Quality Gate: mode=${ops.qualityGate.mode}, evaluated=${ops.qualityGate.totalEvaluated}, published=${ops.qualityGate.publishedCount}, draft=${ops.qualityGate.draftCount}, removed=${ops.qualityGate.removedCount}`,
);

if (crlfViolations.length > 0) {
  console.error('\n[FAIL] CRLF line endings detected in:');
  for (const v of crlfViolations) {
    console.error(`  - ${v}`);
  }
  process.exit(1);
}

console.log('\n[PASS] All SRE preflight checks passed.');
