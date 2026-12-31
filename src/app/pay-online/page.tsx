import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, ShieldCheck, FileCheck2, Phone, Clock } from 'lucide-react';
import { HENOTIC_PAYMENT_METHODS } from '@/config/payment';
import { safeJsonLd } from '@/lib/pseo/schema-graph';
import PayOnlineClient from './PayOnlineClient';

export const metadata: Metadata = {
  title: 'Pay Online — UPI, GPay, PhonePe, Paytm & ICICI Bank | Henotic',
  description:
    'Pay Henotic Healthcare online securely with 0% fee via UPI QR (ashokiitbombay@okicici), Google Pay, PhonePe, Paytm (8879327184), or ICICI Bank Kharghar NEFT/IMPS (103005001895). Instant digital receipt & GST invoice.',
  alternates: {
    canonical: 'https://www.henoticdiagnostics.com/pay-online',
  },
  openGraph: {
    title: 'Pay Online — Henotic Healthcare (UPI, GPay, PhonePe, Paytm & ICICI Bank)',
    description:
      'Instant online payment for MRI, CT, PET-CT, Ultrasound, HSG, SSG, FNAC & Pathology bookings with official GST invoice.',
    url: 'https://www.henoticdiagnostics.com/pay-online',
    type: 'website',
    siteName: 'Henotic Diagnostics',
    images: [
      {
        url: 'https://www.henoticdiagnostics.com/images/payment/henotic-paytm-upi-qr.jpg',
        width: 540,
        height: 920,
        alt: 'Henotic Healthcare Official Paytm and UPI Merchant QR Code',
      },
    ],
  },
};

export default function PayOnlinePage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.henoticdiagnostics.com' },
      { '@type': 'ListItem', position: 2, name: 'Pay Online', item: 'https://www.henoticdiagnostics.com/pay-online' },
    ],
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': 'https://www.henoticdiagnostics.com/pay-online#webpage',
    name: 'Pay Online — Henotic Healthcare & Henotic Diagnostics',
    url: 'https://www.henoticdiagnostics.com/pay-online',
    description:
      'Verified online payment portal accepting UPI QR (ashokiitbombay@okicici), GPay, PhonePe, Paytm (8879327184), Credit Card on UPI, and ICICI Bank Kharghar NEFT/IMPS.',
    publisher: { '@id': 'https://www.henoticdiagnostics.com/#diagnosticlab' },
  };

  const paymentFaqs = [
    {
      q: 'What is Henotic Healthcare’s official UPI ID and mobile number?',
      a: `Official Company UPI ID: ${HENOTIC_PAYMENT_METHODS.upi.vpa}. Official GPay / PhonePe / Paytm Mobile Number: ${HENOTIC_PAYMENT_METHODS.upi.mobileNumber}. Payee Name displayed in your banking app should always read "${HENOTIC_PAYMENT_METHODS.merchantName}".`,
    },
    {
      q: 'Which bank account should I use for NEFT or IMPS transfers?',
      a: `Account Holder: ${HENOTIC_PAYMENT_METHODS.bank.accountHolderName} · Bank: ${HENOTIC_PAYMENT_METHODS.bank.bankName} (${HENOTIC_PAYMENT_METHODS.bank.branchName}) · Account Number: ${HENOTIC_PAYMENT_METHODS.bank.accountNumber} · NEFT & IMPS IFSC Code: ${HENOTIC_PAYMENT_METHODS.bank.neftIfsc}.`,
    },
    {
      q: 'Will I receive an official GST invoice for Mediclaim & Section 80D?',
      a: 'Yes. Once your UTR / Transaction Reference is submitted above, our billing desk verifies settlement within 5–15 minutes and issues an official GST tax invoice eligible for Mediclaim, TPA reimbursement, and Section 80D deductions.',
    },
    {
      q: 'What is your cancellation and refund policy for online payments?',
      a: 'If you need to reschedule or cancel before your scan or sample collection, you qualify for a full refund or zero-fee reschedule to the original payment source.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans mt-[80px] pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(webPageSchema) }}
      />

      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <Link prefetch={false} href="/" className="hover:text-indigo-600 transition">
              Home
            </Link>
            <ChevronRight size={13} className="text-slate-400" />
            <span className="text-slate-900 font-bold">Pay Online</span>
          </nav>
        </div>
      </div>

      {/* Hero Header */}
      <section className="max-w-6xl mx-auto px-4 md:px-8 pt-8 pb-6 text-center space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-[11px] font-black uppercase tracking-[0.16em]">
          <ShieldCheck className="w-3.5 h-3.5" />
          Verified Corporate Payment Portal
        </span>
        <h1 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight leading-tight">
          Online Payment Gateway — {HENOTIC_PAYMENT_METHODS.merchantName}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl mx-auto leading-relaxed">
          Pay instantly with <strong>0% convenience fee</strong> via Google Pay, PhonePe, Paytm, Credit Card on UPI, or direct <strong>ICICI Bank Kharghar Branch</strong> NEFT / IMPS transfer and generate your official payment receipt immediately.
        </p>
      </section>

      {/* Interactive Gateway */}
      <section className="max-w-6xl mx-auto px-4 md:px-8 min-h-[960px]">
        <Suspense
          fallback={
            <div className="min-h-[960px] rounded-3xl bg-white border border-slate-200 p-10 flex items-center justify-center text-center text-sm font-bold text-slate-500">
              Loading secure payment gateway...
            </div>
          }
        >
          <PayOnlineClient />
        </Suspense>
      </section>

      {/* Policies & Help Strip */}
      <section className="max-w-6xl mx-auto px-4 md:px-8 mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-1.5 shadow-sm">
          <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-700">
            <Clock className="w-4 h-4" />
            Fast Verification
          </div>
          <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
            UPI &amp; IMPS transfers are verified within <strong>5–15 minutes</strong>, 24×7. Share your receipt on WhatsApp for priority slot allocation.
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-1.5 shadow-sm">
          <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-indigo-700">
            <FileCheck2 className="w-4 h-4" />
            GST Invoice &amp; Refund Guarantee
          </div>
          <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
            Itemized GST receipts valid for Mediclaim &amp; Section 80D. Protected by our{' '}
            <Link prefetch={false} href="/refund-policy" className="text-indigo-600 font-bold hover:underline">
              Refund Policy
            </Link>{' '}
            and{' '}
            <Link prefetch={false} href="/cancellation-policy" className="text-indigo-600 font-bold hover:underline">
              Cancellation Policy
            </Link>
            .
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-1.5 shadow-sm">
          <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-800">
            <Phone className="w-4 h-4" />
            24×7 Billing Assistance
          </div>
          <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
            Need help with corporate billing or split payment? Call{' '}
            <a href={HENOTIC_PAYMENT_METHODS.helplineTel} className="text-indigo-600 font-black hover:underline">
              {HENOTIC_PAYMENT_METHODS.helplineDisplay}
            </a>
            .
          </p>
        </div>
      </section>

      {/* Payment FAQ */}
      <section className="max-w-6xl mx-auto px-4 md:px-8 mt-10">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
          <h2 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
            Payment &amp; Billing FAQs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {paymentFaqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4">
                <h3 className="text-sm font-black text-slate-900">{faq.q}</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
