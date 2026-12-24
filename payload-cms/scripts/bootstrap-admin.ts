import crypto from 'node:crypto';
import fs from 'node:fs';
import { getPayload } from 'payload';
import config from '../src/payload.config';

async function main() {
  const payload = await getPayload({ config });
  const existing = await payload.find({
    collection: 'users',
    limit: 1,
    depth: 0,
  });

  if (existing.totalDocs > 0) {
    console.log(`BOOTSTRAP_ADMIN: existing users found (${existing.totalDocs}); skipping creation.`);
    process.exit(0);
  }

  const email = process.env.PAYLOAD_ADMIN_EMAIL || 'admin@henoticdiagnostics.com';
  const password = `Hn!${crypto.randomBytes(18).toString('base64url')}`;

  await payload.create({
    collection: 'users',
    data: {
      email,
      password,
      role: 'admin',
      fullName: 'Henotic Diagnostics Admin',
    },
  });

  const outFile = process.env.BOOTSTRAP_OUT_FILE;
  if (outFile) {
    fs.writeFileSync(
      outFile,
      [
        'PAYLOAD_ADMIN_URL=https://www.henoticdiagnostics.com/cms/admin',
        `PAYLOAD_ADMIN_EMAIL=${email}`,
        `PAYLOAD_ADMIN_PASSWORD=${password}`,
        '',
      ].join('\n'),
      { mode: 0o600 },
    );
    fs.chmodSync(outFile, 0o600);
    console.log(`BOOTSTRAP_ADMIN: created ${email}; credentials saved to ${outFile} (chmod 600).`);
  } else {
    console.log(`BOOTSTRAP_ADMIN: created ${email} (no BOOTSTRAP_OUT_FILE set; password not logged).`);
  }
  process.exit(0);
}

main().catch((err) => {
  console.error('BOOTSTRAP_ADMIN_ERROR:', err instanceof Error ? err.message : String(err));
  process.exit(1);
});
