/**
 * Non-destructive backup utility for local patient leads and private prescription files.
 * Copies `LEAD_DATA_DIR` (`data/*.jsonl` + `data/prescriptions/`) to `data/backups/leads-<timestamp>/`.
 * Usage:
 *   npm run leads:backup -- --dry-run
 *   npm run leads:backup
 */
import fs from 'node:fs';
import path from 'node:path';

function copyDirRecursive(src: string, dest: string): number {
  if (!fs.existsSync(src)) return 0;
  fs.mkdirSync(dest, { recursive: true });
  let count = 0;
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      count += copyDirRecursive(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
      count++;
    }
  }
  return count;
}

function main() {
  const dryRun = process.argv.includes('--dry-run');
  const dataDir = process.env.LEAD_DATA_DIR || path.join(process.cwd(), 'data');
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupDir = path.join(dataDir, 'backups', `leads-${timestamp}`);

  const jsonlFiles = fs.existsSync(dataDir)
    ? fs.readdirSync(dataDir).filter((f) => f.endsWith('.jsonl'))
    : [];
  const rxDir = process.env.PRIVATE_PRESCRIPTIONS_DIR || path.join(dataDir, 'prescriptions');
  const rxCount = fs.existsSync(rxDir)
    ? fs.readdirSync(rxDir).filter((f) => !f.startsWith('.')).length
    : 0;

  console.log(
    JSON.stringify(
      {
        mode: dryRun ? 'dry-run' : 'backup',
        dataDir,
        backupDir,
        jsonlFiles,
        prescriptionsDir: rxDir,
        prescriptionCount: rxCount,
      },
      null,
      2,
    ),
  );

  if (dryRun) {
    console.log('[backup-leads] Dry run complete — no files copied.');
    return;
  }

  fs.mkdirSync(backupDir, { recursive: true });
  let copied = 0;
  for (const f of jsonlFiles) {
    fs.copyFileSync(path.join(dataDir, f), path.join(backupDir, f));
    copied++;
  }
  copied += copyDirRecursive(rxDir, path.join(backupDir, 'prescriptions'));
  console.log(`[backup-leads] Backup complete — copied ${copied} file(s) to ${backupDir}.`);
}

main();
