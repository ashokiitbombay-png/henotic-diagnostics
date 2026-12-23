import type { Metadata } from 'next';
import LeadsAnalyticsView from '@/components/admin/LeadsAnalyticsView';

export const metadata: Metadata = {
  title: 'Leads Analytics Dashboard | Henotic Diagnostics',
  description:
    'Real-time patient booking capture, conversion funnel, attribution analytics, and coordinator dispatch dashboard.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function LeadsDashboardPage() {
  return <LeadsAnalyticsView />;
}
