import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import { generatePseoTestSample } from './helpers/sample-generator';

describe('Nightly production E2E workflow & sample generator coverage', () => {
  it('defines a valid scheduled and dispatchable nightly-e2e.yml workflow', () => {
    const workflowPath = path.join(process.cwd(), '.github', 'workflows', 'nightly-e2e.yml');
    expect(fs.existsSync(workflowPath)).toBe(true);
    const content = fs.readFileSync(workflowPath, 'utf8');

    expect(content).toContain("cron: '30 20 * * *'");
    expect(content).toContain('workflow_dispatch:');
    expect(content).toContain('contents: read');
    expect(content).toContain('PSEO_SAMPLE_COUNT');
    expect(content).toContain('https://www.henoticdiagnostics.com');
    expect(content).toContain('tests/pseo-regression.spec.ts');
    expect(content).toContain('upload-artifact@v4');
  });

  it('generates 500 unique canonical URLs covering /pay-online and all 18 silos', () => {
    const sample = generatePseoTestSample(500);
    expect(sample).toHaveLength(500);

    const urls = new Set(sample.map((entry) => entry.url));
    expect(urls.size).toBe(500);

    expect(urls.has('/pay-online')).toBe(true);
    expect(urls.has('/services/pet-ct-scans/pet-ct/navi-mumbai/kharghar')).toBe(true);
    expect(
      urls.has('/services/cardiology/interventional-cardiology/coronary-angioplasty/navi-mumbai/kharghar'),
    ).toBe(true);
    expect(
      urls.has('/services/liver-health/liver-fibrosis-assessment/liver-fibroscan/navi-mumbai/kharghar'),
    ).toBe(true);
  });
});
