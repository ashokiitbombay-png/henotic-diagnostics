'use client';

import React, { useState } from 'react';
import { Shield, Loader2, CheckCircle, AlertCircle, CreditCard, QrCode } from 'lucide-react';
import { PAYMENT_CONFIG, isRazorpayConfigured } from '@/config/payment';
import OnlinePaymentGateway from './OnlinePaymentGateway';

interface RazorpayCheckoutProps {
  amount: number;
  serviceName: string;
  patientName: string;
  patientPhone: string;
  patientEmail?: string;
  onSuccess?: (paymentId: string) => void;
  onError?: (error: string) => void;
}

export default function RazorpayCheckout({
  amount,
  serviceName,
  patientName,
  patientPhone,
  patientEmail,
  onSuccess,
  onError,
}: RazorpayCheckoutProps) {
  const razorpayReady = isRazorpayConfigured(PAYMENT_CONFIG.razorpayKeyId);
  const [showDirectGateway, setShowDirectGateway] = useState(!razorpayReady);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const loadRazorpayScript = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    if (!razorpayReady) {
      setShowDirectGateway(true);
      return;
    }

    setStatus('loading');

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) throw new Error('Failed to load payment gateway');

      const serviceSlug = serviceName.toLowerCase().replace(/\s+/g, '-');
      const orderRes = await fetch('/api/payment/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount,
          serviceSlug,
          patientName,
          patientPhone,
          ...(patientEmail ? { patientEmail } : {}),
        }),
      });

      const orderData = await orderRes.json();

      if (orderData.mock) {
        setShowDirectGateway(true);
        setStatus('idle');
        return;
      }

      const options = {
        key: PAYMENT_CONFIG.razorpayKeyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: PAYMENT_CONFIG.companyName,
        description: `${serviceName} — ${PAYMENT_CONFIG.description}`,
        order_id: orderData.orderId,
        image: PAYMENT_CONFIG.companyLogo,
        prefill: {
          name: patientName,
          contact: patientPhone,
          ...(patientEmail ? { email: patientEmail } : {}),
        },
        theme: PAYMENT_CONFIG.theme,
        handler: async function (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) {
          const verifyRes = await fetch('/api/payment/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              amount,
              serviceSlug,
              patientName,
              patientPhone,
              ...(patientEmail ? { patientEmail } : {}),
            }),
          });

          const verifyData = await verifyRes.json();

          if (verifyData.verified) {
            setStatus('success');
            setMessage('Payment successful! Your booking is confirmed.');
            onSuccess?.(response.razorpay_payment_id);
          } else {
            setStatus('error');
            setMessage('Payment verification failed. Please contact support.');
            onError?.('Verification failed');
          }
        },
        modal: {
          ondismiss: function () {
            setStatus('idle');
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (response: { error?: { description?: string } }) {
        const desc = response.error?.description || 'Payment failed';
        setStatus('error');
        setMessage(desc);
        onError?.(desc);
      });
      rzp.open();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Something went wrong';
      setStatus('error');
      setMessage(msg);
      onError?.(msg);
    }
  };

  if (showDirectGateway) {
    return (
      <div className="space-y-3">
        <OnlinePaymentGateway
          compact
          defaultAmount={amount}
          defaultServiceName={serviceName}
          defaultPatientName={patientName}
          defaultPatientPhone={patientPhone}
          defaultPatientEmail={patientEmail}
          onPaymentSuccess={(receipt) => onSuccess?.(receipt.paymentId)}
        />
        {razorpayReady && (
          <button
            type="button"
            onClick={() => setShowDirectGateway(false)}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
          >
            ← Back to Razorpay Card / NetBanking Checkout
          </button>
        )}
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200">
        <CheckCircle className="text-emerald-600 shrink-0" size={20} />
        <p className="text-sm font-semibold text-emerald-800">{message}</p>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200">
          <AlertCircle className="text-red-600 shrink-0" size={20} />
          <p className="text-sm font-semibold text-red-800">{message}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setStatus('idle');
              setMessage('');
            }}
            className="text-sm font-bold text-blue-600 hover:text-blue-800 cursor-pointer"
          >
            Try again
          </button>
          <button
            type="button"
            onClick={() => setShowDirectGateway(true)}
            className="text-sm font-bold text-emerald-700 hover:text-emerald-900 cursor-pointer"
          >
            Pay via UPI / GPay / PhonePe / ICICI Bank
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <button
        type="button"
        onClick={handlePayment}
        disabled={status === 'loading'}
        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-sm hover:from-emerald-700 hover:to-teal-700 transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
      >
        {status === 'loading' ? (
          <Loader2 size={18} className="animate-spin" />
        ) : (
          <>
            <CreditCard size={18} />
            Pay ₹{amount.toLocaleString('en-IN')}
            <Shield size={14} className="ml-1 opacity-70" />
          </>
        )}
      </button>
      <button
        type="button"
        onClick={() => setShowDirectGateway(true)}
        className="w-full flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 font-bold text-xs transition cursor-pointer"
      >
        <QrCode size={14} />
        Pay via UPI QR / GPay / PhonePe / Paytm / ICICI Bank (0% Fee)
      </button>
    </div>
  );
}
