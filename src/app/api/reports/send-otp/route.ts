import { NextRequest, NextResponse } from 'next/server';
import { normalizeIndianPhone } from '@/lib/auth/otp';
import { isConfiguredSecret } from '@/lib/config/integrations';
import { rateLimitDistributed, getClientIP } from '@/lib/rate-limit';
import { isIpLockedOut, recordSecurityEvent } from '@/lib/security/abuse-telemetry';
import { buildReportDeskWhatsAppUrl } from '@/lib/reports/report-session';
import { isWhatsAppOtpConfigured, issueAndSendWhatsAppOtp } from '@/lib/auth/whatsapp-otp';

export const dynamic = 'force-dynamic';

const NO_STORE_HEADERS = {
  'Cache-Control': 'private, no-store',
};

/**
 * SMS OTP Dispatch for Patient Report Access (`/reports`).
 *
 * Security Controls:
 * - Strict 10-digit Indian mobile validation (`normalizeIndianPhone`)
 * - Distributed rate limits: 15 requests/IP/15min, 3 requests/phone/15min
 * - Placeholder-safe secret checks (never dispatches using template placeholders)
 * - Mock mode strictly disabled when `NODE_ENV === 'production'`
 * - Graceful 503 WhatsApp Report Desk fallback when SMS OTP is not yet configured
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const cleanPhone = normalizeIndianPhone(String(body?.phone || ''));
    if (!cleanPhone) {
      return NextResponse.json(
        {
          sent: false,
          message: 'Invalid phone number format. Please enter a valid 10-digit mobile number.',
        },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    // Rate limit per IP: 15 OTP dispatches per 15 minutes
    const ip = getClientIP(request);
    const lockout = await isIpLockedOut(ip, 'patient_otp');
    if (lockout.locked) {
      return NextResponse.json(
        { sent: false, message: 'Too many failed attempts. Please try again later.' },
        {
          status: 429,
          headers: {
            ...NO_STORE_HEADERS,
            'Retry-After': String(lockout.retryAfterSeconds),
          },
        }
      );
    }

    const ipLimiter = await rateLimitDistributed(`otp-send-ip:${ip}`, 15, 15 * 60_000);
    if (!ipLimiter.success) {
      void recordSecurityEvent({
        eventType: 'rate_limit_exceeded',
        ip,
        route: '/api/reports/send-otp',
        detail: { scope: 'ip' },
      });
      return NextResponse.json(
        { sent: false, message: 'Too many OTP requests. Please try again later.' },
        {
          status: 429,
          headers: {
            ...NO_STORE_HEADERS,
            'Retry-After': String(Math.ceil((ipLimiter.resetTime - Date.now()) / 1000)),
          },
        }
      );
    }

    // Rate limit per phone: 3 OTP dispatches per 15 minutes
    const phoneLimiter = await rateLimitDistributed(`otp-send-phone:${cleanPhone}`, 3, 15 * 60_000);
    if (!phoneLimiter.success) {
      void recordSecurityEvent({
        eventType: 'rate_limit_exceeded',
        ip,
        route: '/api/reports/send-otp',
        detail: { scope: 'phone' },
      });
      return NextResponse.json(
        {
          sent: false,
          message: 'Too many OTP requests for this phone number. Please try again in 15 minutes.',
        },
        {
          status: 429,
          headers: {
            ...NO_STORE_HEADERS,
            'Retry-After': String(Math.ceil((phoneLimiter.resetTime - Date.now()) / 1000)),
          },
        }
      );
    }

    const whatsappDeskUrl = buildReportDeskWhatsAppUrl({ phone: cleanPhone });
    const isProd = process.env.NODE_ENV === 'production';
    const otpProvider = (process.env.OTP_PROVIDER || '').trim().toLowerCase();

    // ── Mode A: Development / Test Mock OTP ──
    if (
      !isProd &&
      (process.env.NODE_ENV === 'development' || otpProvider === 'mock' || otpProvider === 'demo')
    ) {
      return NextResponse.json(
        {
          sent: true,
          mock: true,
          provider: 'mock',
          message: 'Verification code ready (development mode: use 123456).',
        },
        { status: 200, headers: NO_STORE_HEADERS }
      );
    }

    // ── Mode B: Twilio Verify SMS ──
    if (
      otpProvider === 'twilio' &&
      isConfiguredSecret(process.env.TWILIO_ACCOUNT_SID) &&
      isConfiguredSecret(process.env.TWILIO_AUTH_TOKEN) &&
      isConfiguredSecret(process.env.TWILIO_VERIFY_SID)
    ) {
      try {
        const sid = (process.env.TWILIO_ACCOUNT_SID as string).trim();
        const authToken = (process.env.TWILIO_AUTH_TOKEN as string).trim();
        const verifySid = (process.env.TWILIO_VERIFY_SID as string).trim();
        const auth = Buffer.from(`${sid}:${authToken}`).toString('base64');

        const res = await fetch(
          `https://verify.twilio.com/v2/Services/${encodeURIComponent(verifySid)}/Verifications`,
          {
            method: 'POST',
            headers: {
              Authorization: `Basic ${auth}`,
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
              To: `+91${cleanPhone}`,
              Channel: 'sms',
            }),
            signal: AbortSignal.timeout(8000),
          }
        );

        const data = await res.json().catch(() => ({}));
        if (res.ok && (data?.status === 'pending' || data?.status === 'approved')) {
          return NextResponse.json(
            { sent: true, provider: 'twilio', message: 'Verification code sent via SMS.' },
            { status: 200, headers: NO_STORE_HEADERS }
          );
        }

        console.error('[OTP Send] Twilio Verify failed with status', res.status);
        return NextResponse.json(
          {
            sent: false,
            whatsappDeskUrl,
            message:
              'Unable to send SMS OTP right now. Please try again or request your PDF report via WhatsApp.',
          },
          { status: 502, headers: NO_STORE_HEADERS }
        );
      } catch (err: unknown) {
        console.error('[OTP Send] Twilio error:', err instanceof Error ? err.message : String(err));
        return NextResponse.json(
          {
            sent: false,
            whatsappDeskUrl,
            message:
              'Unable to send SMS OTP right now. Please try again or request your PDF report via WhatsApp.',
          },
          { status: 502, headers: NO_STORE_HEADERS }
        );
      }
    }

    // ── Mode C: MSG91 OTP ──
    if (otpProvider === 'msg91' && isConfiguredSecret(process.env.MSG91_AUTH_KEY)) {
      try {
        const authKey = (process.env.MSG91_AUTH_KEY as string).trim();
        const templateId = process.env.MSG91_TEMPLATE_ID;
        const payload: Record<string, string> = {
          mobile: `91${cleanPhone}`,
        };
        if (isConfiguredSecret(templateId)) {
          payload.template_id = (templateId as string).trim();
        }

        const res = await fetch('https://control.msg91.com/api/v5/otp', {
          method: 'POST',
          headers: {
            authkey: authKey,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(8000),
        });

        const data = await res.json().catch(() => ({}));
        if (res.ok && data?.type === 'success') {
          return NextResponse.json(
            { sent: true, provider: 'msg91', message: 'Verification code sent via SMS.' },
            { status: 200, headers: NO_STORE_HEADERS }
          );
        }

        console.error('[OTP Send] MSG91 failed with status', res.status);
        return NextResponse.json(
          {
            sent: false,
            whatsappDeskUrl,
            message:
              'Unable to send SMS OTP right now. Please try again or request your PDF report via WhatsApp.',
          },
          { status: 502, headers: NO_STORE_HEADERS }
        );
      } catch (err: unknown) {
        console.error('[OTP Send] MSG91 error:', err instanceof Error ? err.message : String(err));
        return NextResponse.json(
          {
            sent: false,
            whatsappDeskUrl,
            message:
              'Unable to send SMS OTP right now. Please try again or request your PDF report via WhatsApp.',
          },
          { status: 502, headers: NO_STORE_HEADERS }
        );
      }
    }

    // ── Mode C2: Meta WhatsApp Cloud API OTP ──
    if (otpProvider === 'whatsapp' && isWhatsAppOtpConfigured()) {
      const waResult = await issueAndSendWhatsAppOtp(cleanPhone);
      if (waResult.sent) {
        return NextResponse.json(
          {
            sent: true,
            provider: 'whatsapp',
            message: 'Verification code sent to your WhatsApp number.',
          },
          { status: 200, headers: NO_STORE_HEADERS },
        );
      }
      return NextResponse.json(
        {
          sent: false,
          whatsappDeskUrl,
          message:
            waResult.error ||
            'Unable to send WhatsApp OTP right now. Please contact our 24/7 report desk.',
        },
        { status: 502, headers: NO_STORE_HEADERS },
      );
    }

    // ── Mode D: Unconfigured Production Fallback ──
    return NextResponse.json(
      {
        sent: false,
        whatsappDeskUrl,
        message:
          'Direct SMS OTP delivery is currently updating. Please contact our 24/7 desk at 088793 27184 or via WhatsApp for immediate PDF report delivery.',
      },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { sent: false, message: 'OTP dispatch service error. Please try again shortly.' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
