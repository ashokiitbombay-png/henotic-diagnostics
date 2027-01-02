import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const repoRoot = process.cwd();
const readRepoFile = (relPath: string) => fs.readFileSync(path.join(repoRoot, relPath), 'utf8');
const exists = (relPath: string) => fs.existsSync(path.join(repoRoot, relPath));

describe('Phase 1 — Code Quality, Dependency Hygiene & CI/CD Modernization', () => {
  it('configures ESLint 9 flat config with Next.js Core Web Vitals, TypeScript, and Prettier', () => {
    const eslintCfg = readRepoFile('eslint.config.mjs');
    expect(eslintCfg).toContain('eslint-config-next/core-web-vitals');
    expect(eslintCfg).toContain('eslint-config-next/typescript');
    expect(eslintCfg).toContain('eslint-config-prettier/flat');
    expect(exists('.prettierrc.json')).toBe(true);
    expect(exists('.prettierignore')).toBe(true);
  });

  it('removes dead WordPress GraphQL dependencies, legacy files, and duplicate payload-cms dirs', () => {
    const pkg = JSON.parse(readRepoFile('package.json')) as {
      dependencies?: Record<string, string>;
      scripts?: Record<string, string>;
    };
    const deps = pkg.dependencies ?? {};
    for (const deadPkg of ['@apollo/client', 'graphql', 'rxjs', 'dataloader', '@next/third-parties']) {
      expect(deps[deadPkg], `Expected ${deadPkg} to be removed from dependencies`).toBeUndefined();
    }
    expect(pkg.scripts?.lint).toMatch(/\beslint\b/);
    expect(pkg.scripts?.typecheck).toBe('tsc --noEmit');
    expect(pkg.scripts?.['payload:typecheck']).toContain('payload-cms');
    expect(pkg.scripts?.['test:dataloader']).toBeUndefined();

    for (const deadFile of [
      'src/lib/apollo-client.ts',
      'src/lib/wordpress/queries.ts',
      'src/lib/graphql/dataloader.ts',
      'tests/dataloader.test.ts',
    ]) {
      expect(exists(deadFile), `Expected ${deadFile} to be deleted`).toBe(false);
    }

    expect(exists('payload-cms/collections')).toBe(false);
    expect(exists('payload-cms/globals')).toBe(false);
    expect(readRepoFile('next.config.ts')).not.toContain('@apollo/client');
  });

  it('enforces typecheck, lint, and payload typecheck in ci.yml without WORDPRESS_API_URL', () => {
    const ciYml = readRepoFile('.github/workflows/ci.yml');
    expect(ciYml).toContain('npm run typecheck');
    expect(ciYml).toContain('npm run lint');
    expect(ciYml).toContain('npm run payload:typecheck');
    expect(ciYml).not.toContain('WORDPRESS_API_URL');
  });

  it('supports --prebuilt tarball activation and lockfile-hash check in deploy.sh with LF endings', () => {
    const deploySh = readRepoFile('deploy/gcp-vm/deploy.sh');
    expect(deploySh.includes('\r\n')).toBe(false);
    expect(deploySh).toContain('--prebuilt');
    expect(deploySh).toContain('.vm-lockfile.sha256');
    expect(deploySh).toContain('tar -xzf "$PREBUILT_TARBALL"');
    expect(deploySh).toContain('npm run build');
  });

  it('provides deploy-payload.sh guarding .env, reloading henotic-payload, and supporting --sync-governance with LF endings', () => {
    const deployPayloadSh = readRepoFile('deploy/gcp-vm/deploy-payload.sh');
    expect(deployPayloadSh.includes('\r\n')).toBe(false);
    expect(deployPayloadSh).toContain('if [[ ! -s "$PAYLOAD_DIR/.env" ]]');
    expect(deployPayloadSh).toContain('--sync-governance');
    expect(deployPayloadSh).toContain('--only henotic-payload');
    expect(deployPayloadSh).toContain('payload-seed-governance.ts --apply');
  });

  it('builds standalone tarball on CI runner, uploads via scp, and triggers deploy-payload.sh on change', () => {
    const deployYml = readRepoFile('.github/workflows/deploy.yml');
    expect(deployYml).toContain('npm run build');
    expect(deployYml).toContain("grep -E '^NEXT_PUBLIC_[A-Z0-9_]+='");
    expect(deployYml).toContain('scp -i');
    expect(deployYml).toContain('./deploy/gcp-vm/deploy.sh --prebuilt /tmp/henotic-standalone.tar.gz');
    expect(deployYml).toContain('./deploy/gcp-vm/deploy-payload.sh');
    expect(deployYml).toContain('payload-seed-governance.ts --apply');
  });
});
