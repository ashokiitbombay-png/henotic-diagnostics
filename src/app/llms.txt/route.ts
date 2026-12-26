import { NextResponse } from 'next/server';
import fs from 'node:fs';
import path from 'node:path';
import { getEffectiveStatus } from '@/lib/pseo/route-action-cache';

export const dynamic = 'force-dynamic';

function filterPublishedServiceLines(markdown: string): string {
  return markdown
    .split(/\r?\n/)
    .filter((line) => {
      const matches = [...line.matchAll(/https:\/\/www\.henoticdiagnostics\.com(\/services\/[a-z0-9/-]+)/gi)];
      if (matches.length === 0) return true;
      // Keep bullet lines only if their primary service URL is published
      return getEffectiveStatus(matches[0][1]) === 'published';
    })
    .join('\n');
}

export async function GET() {
  const filePath = path.join(process.cwd(), 'src', 'config', 'llms', 'llms.txt');
  const rawContent = fs.existsSync(filePath)
    ? fs.readFileSync(filePath, 'utf8')
    : '# Henotic Diagnostics\nhttps://www.henoticdiagnostics.com/services/genetic-testing\n';
  const content = filterPublishedServiceLines(rawContent);

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=300, s-maxage=300, stale-while-revalidate=600',
    },
  });
}
