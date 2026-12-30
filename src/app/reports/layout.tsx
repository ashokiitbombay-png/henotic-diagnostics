import { Metadata } from 'next';
import BreadcrumbJsonLd from '@/components/seo/BreadcrumbJsonLd';

export const metadata: Metadata = {
  title: 'Download Reports | Henotic Diagnostics',
  description: 'Access and download your diagnostic reports securely online.',
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: 'https://www.henoticdiagnostics.com/reports',
  },
};

export default function ReportsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd pathname="/reports" />
      {children}
    </>
  );
}
