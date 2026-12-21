import { NextResponse } from 'next/server';
import fs from 'node:fs';
import path from 'node:path';

export const dynamic = 'force-dynamic';

export async function GET() {
  const filePath = path.join(process.cwd(), 'public', 'llms.txt');
  const content = fs.existsSync(filePath)
    ? fs.readFileSync(filePath, 'utf8')
    : '# Henotic Diagnostics\nhttps://www.henoticdiagnostics.com/services/genetic-testing\n';

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
