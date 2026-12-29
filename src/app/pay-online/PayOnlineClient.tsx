'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import OnlinePaymentGateway from '@/components/payment/OnlinePaymentGateway';

export default function PayOnlineClient() {
  const searchParams = useSearchParams();
  const rawAmount = searchParams.get('amount') || '';
  const parsedAmount = parseInt(rawAmount.replace(/[₹,\s]/g, ''), 10);

  return (
    <OnlinePaymentGateway
      defaultAmount={Number.isFinite(parsedAmount) && parsedAmount > 0 ? parsedAmount : undefined}
      defaultServiceName={searchParams.get('service') || ''}
      defaultServiceSlug={searchParams.get('slug') || ''}
      defaultPatientName={searchParams.get('name') || ''}
      defaultPatientPhone={searchParams.get('phone') || ''}
      defaultPatientEmail={searchParams.get('email') || ''}
      defaultBookingRef={searchParams.get('ref') || ''}
    />
  );
}
