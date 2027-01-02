import type { Metadata } from 'next';
import { connection } from 'next/server';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Operations Dashboard | Henotic Diagnostics',
  description:
    'Internal diagnostic operations dashboard for leads, payments, reminders, and runtime diagnostics.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Ensures dynamic SSR on /admin and /admin/* so Next.js 16 applies the
  // per-request CSP nonce injected by proxy.ts without deopting public SSG/ISR pages.
  await connection();
  return <>{children}</>;
}
