import { NextResponse } from 'next/server';
import fs from 'node:fs';
import path from 'node:path';
import { getAll350WesLocalities, PRIMARY_WES_SLUG, WES_LOCATION_ALIASES } from '@/config/wes-test';
import { computeWesHubLogistics } from '@/lib/pseo/haversine-hub';

export const dynamic = 'force-dynamic';

export async function GET() {
  const filePath = path.join(process.cwd(), 'src', 'config', 'llms', 'llms-full.txt');
  const baseText = fs.existsSync(filePath)
    ? fs.readFileSync(filePath, 'utf8').trimEnd()
    : '# Henotic Diagnostics — Full LLMO Clinical Index';

  const localities = getAll350WesLocalities();
  const matrixLines = [
    '',
    '## Whole Exome Sequencing (WES) 350-Locality PIN & Cold-Chain Matrix',
    '',
    '| Locality | Region | PIN | Lat | Lng | Nearest Hub | Distance (km) | Cold-Chain ETA | Canonical URL |',
    '|---|---|---|---|---|---|---:|---|---|',
  ];

  for (const loc of localities) {
    if (loc.slug in WES_LOCATION_ALIASES) {
      matrixLines.push(
        `| ${loc.name} (Alias) | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | Redirects 301 → ${WES_LOCATION_ALIASES[loc.slug]} | — | — | https://www.henoticdiagnostics.com/services/genetic-testing/${PRIMARY_WES_SLUG}/${WES_LOCATION_ALIASES[loc.slug]} |`,
      );
      continue;
    }
    const logistics = computeWesHubLogistics(loc.slug);
    matrixLines.push(
      `| ${loc.name} | ${loc.regionName} | ${loc.pincode} | ${loc.latitude} | ${loc.longitude} | ${logistics?.nearestHubName ?? 'Henotic Diagnostics Kharghar'} | ${logistics?.distanceToNearestHubKm ?? '—'} | ${logistics?.coldChainEtaMinutes ?? '45–75 mins'} | https://www.henoticdiagnostics.com/services/genetic-testing/${PRIMARY_WES_SLUG}/${loc.slug} |`,
    );
  }

  return new NextResponse(`${baseText}\n${matrixLines.join('\n')}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=300, s-maxage=300, stale-while-revalidate=600',
    },
  });
}
