import { NextRequest, NextResponse } from 'next/server';
import { rateLimitDistributed, getClientIP } from '@/lib/rate-limit';
import {
  clearAuthFailures,
  isIpLockedOut,
  recordAuthFailureAndCheckLockout,
  recordSecurityEvent,
} from '@/lib/security/abuse-telemetry';
import { isConfiguredSecret } from '@/lib/config/integrations';
import {
  REPORT_SESSION_COOKIE,
  REPORT_SESSION_TTL_SECONDS,
  buildReportDeskWhatsAppUrl,
  createReportSessionCookieValue,
  getPatientPortalBundleAsync,
} from '@/lib/reports/report-session';
import { verifyStoredWhatsAppOtp } from '@/lib/auth/whatsapp-otp';

/**
 * OTP Verification for Patient Report Access
 *
 * Security Controls:
 * - Rate limited: 5 attempts per phone per 15 minutes
 * - Rate limited: 20 attempts per IP per 15 minutes
 * - Phone format validation (10-digit Indian mobile)
 * - Issues short-lived HMAC-signed HttpOnly report session cookie on success
 * - Safe fallback to instant WhatsApp support for live patients
 */

const PHONE_REGEX = /^[6-9]\d{9}$/;

async function buildVerifiedResponse(
  cleanPhone: string,
  extra: Record<string, unknown>,
) {
  const { reports, biomarkerTrends } = await getPatientPortalBundleAsync(cleanPhone);
  const whatsappDeskUrl = buildReportDeskWhatsAppUrl({ phone: cleanPhone });
  const response = NextResponse.json(
    {
      verified: true,
      ...extra,
      phone: cleanPhone,
      reports,
      biomarkerTrends,
      whatsappDeskUrl,
    },
    {
      status: 200,
      headers: {
        'Cache-Control': 'private, no-store',
      },
    },
  );

  const cookieValue = createReportSessionCookieValue(cleanPhone);
  if (cookieValue) {
    response.cookies.set(REPORT_SESSION_COOKIE, cookieValue, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: REPORT_SESSION_TTL_SECONDS,
      path: '/',
    });
  }

  return response;
}

export async function POST(request: NextRequest) {
  try {
    const { phone, otp } = await request.json();

    if (!phone || !otp) {
      return NextResponse.json(
        { verified: false, message: 'Phone and OTP are required' },
        { status: 400 }
      );
    }

    // Validate phone format
    const cleanPhone = String(phone).replace(/[\s\-+]/g, '').replace(/^91/, '');
    if (!PHONE_REGEX.test(cleanPhone)) {
      return NextResponse.json(
        { verified: false, message: 'Invalid phone number format. Please enter a valid 10-digit mobile number.' },
        { status: 400 }
      );
    }

    // Validate OTP format (must be 4-6 digit numeric)
    const cleanOtp = String(otp).trim();
    if (!/^\d{4,6}$/.test(cleanOtp)) {
      return NextResponse.json(
        { verified: false, message: 'Invalid OTP format. Please enter the 4 to 6 digit code received.' },
        { status: 400 }
      );
    }

    // Rate limit per IP: 20 attempts per 15 minutes
    const ip = getClientIP(request);
    const lockout = await isIpLockedOut(ip, 'patient_otp');
    if (lockout.locked) {
      return NextResponse.json(
        { verified: false, message: 'Too many failed verification attempts. Please try again later.' },
        { status: 429, headers: { 'Retry-After': String(lockout.retryAfterSeconds) } }
      );
    }

    const ipLimiter = await rateLimitDistributed(`otp-ip:${ip}`, 20, 15 * 60_000);
    if (!ipLimiter.success) {
      void recordSecurityEvent({
        eventType: 'rate_limit_exceeded',
        ip,
        route: '/api/reports/verify-otp',
        detail: { scope: 'ip' },
      });
      return NextResponse.json(
        { verified: false, message: 'Too many attempts. Please try again later.' },
        { status: 429, headers: { 'Retry-After': String(Math.ceil((ipLimiter.resetTime - Date.now()) / 1000)) } }
      );
    }

    // Rate limit per phone: 5 attempts per 15 minutes
    const phoneLimiter = await rateLimitDistributed(`otp-phone:${cleanPhone}`, 5, 15 * 60_000);
    if (!phoneLimiter.success) {
      void recordSecurityEvent({
        eventType: 'rate_limit_exceeded',
        ip,
        route: '/api/reports/verify-otp',
        detail: { scope: 'phone' },
      });
      return NextResponse.json(
        { verified: false, message: 'Too many OTP attempts for this phone number. Please try again in 15 minutes.' },
        { status: 429, headers: { 'Retry-After': String(Math.ceil((phoneLimiter.resetTime - Date.now()) / 1000)) } }
      );
    }

    // ── Mode A: Development Only Mock OTP (123456 or 999999) ──
    // Strictly disallowed in production environments
    const isProd = process.env.NODE_ENV === 'production';
    const otpProvider = (process.env.OTP_PROVIDER || '').trim().toLowerCase();
    if (!isProd && (process.env.NODE_ENV === 'development' || otpProvider === 'mock' || otpProvider === 'demo')) {
      if (cleanOtp === '123456' || cleanOtp === '999999') {
        await clearAuthFailures(ip, 'patient_otp');
        return await buildVerifiedResponse(cleanPhone, {
          mock: true,
          message: 'OTP verified successfully (development mode).',
        });
      }
      await recordAuthFailureAndCheckLockout(ip, 'patient_otp', { maxFailures: 8 });
      void recordSecurityEvent({
        eventType: 'auth_failure',
        ip,
        route: '/api/reports/verify-otp',
        detail: { provider: 'mock' },
      });
      return NextResponse.json({ verified: false, message: 'Invalid or expired OTP code' }, { status: 400 });
    }

    // ── Mode B: Twilio Verify Gateway (if configured) ──
    if (
      otpProvider === 'twilio' &&
      isConfiguredSecret(process.env.TWILIO_ACCOUNT_SID) &&
      isConfiguredSecret(process.env.TWILIO_AUTH_TOKEN) &&
      isConfiguredSecret(process.env.TWILIO_VERIFY_SID)
    ) {
      try {
        const auth = Buffer.from(`${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`).toString('base64');
        const twilioUrl = `https://verify.twilio.com/v2/Services/${process.env.TWILIO_VERIFY_SID}/VerificationCheck`;
        const res = await fetch(twilioUrl, {
          method: 'POST',
          headers: {
            'Authorization': `Basic ${auth}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({
            To: `+91${cleanPhone}`,
            Code: cleanOtp,
          }),
          signal: AbortSignal.timeout(8000),
        });
        const twilioData = await res.json();
        if (twilioData.status === 'approved') {
          await clearAuthFailures(ip, 'patient_otp');
          return await buildVerifiedResponse(cleanPhone, { message: 'OTP verified successfully' });
        } else {
          await recordAuthFailureAndCheckLockout(ip, 'patient_otp', { maxFailures: 8 });
          void recordSecurityEvent({
            eventType: 'auth_failure',
            ip,
            route: '/api/reports/verify-otp',
            detail: { provider: 'twilio' },
          });
          return NextResponse.json({ verified: false, message: 'Invalid or expired OTP code' }, { status: 400 });
        }
      } catch (twilioErr: unknown) {
        console.error('[OTP] Twilio verification error:', twilioErr instanceof Error ? twilioErr.message : String(twilioErr));
      }
    }

    // ── Mode C: MSG91 OTP Gateway (if configured) ──
    if (otpProvider === 'msg91' && isConfiguredSecret(process.env.MSG91_AUTH_KEY)) {
      try {
        const res = await fetch(`https://control.msg91.com/api/v5/otp/verify?otp=${cleanOtp}&mobile=91${cleanPhone}`, {
          method: 'GET',
          headers: { 'authkey': process.env.MSG91_AUTH_KEY as string },
          signal: AbortSignal.timeout(8000),
        });
        const msg91Data = await res.json();
        if (msg91Data.type === 'success') {
          await clearAuthFailures(ip, 'patient_otp');
          return await buildVerifiedResponse(cleanPhone, { message: 'OTP verified successfully' });
        } else {
          await recordAuthFailureAndCheckLockout(ip, 'patient_otp', { maxFailures: 8 });
          void recordSecurityEvent({
            eventType: 'auth_failure',
            ip,
            route: '/api/reports/verify-otp',
            detail: { provider: 'msg91' },
          });
          return NextResponse.json({ verified: false, message: msg91Data.message || 'Invalid OTP' }, { status: 400 });
        }
      } catch (msg91Err: unknown) {
        console.error('[OTP] MSG91 error:', msg91Err instanceof Error ? msg91Err.message : String(msg91Err));
      }
    }

    // ── Mode C2: Meta WhatsApp Cloud API OTP Verification ──
    if (otpProvider === 'whatsapp') {
      const ok = await verifyStoredWhatsAppOtp(cleanPhone, cleanOtp);
      if (ok) {
        await clearAuthFailures(ip, 'patient_otp');
        return await buildVerifiedResponse(cleanPhone, { message: 'OTP verified successfully' });
      }
      await recordAuthFailureAndCheckLockout(ip, 'patient_otp', { maxFailures: 8 });
      void recordSecurityEvent({
        eventType: 'auth_failure',
        ip,
        route: '/api/reports/verify-otp',
        detail: { provider: 'whatsapp' },
      });
      return NextResponse.json({ verified: false, message: 'Invalid or expired OTP code' }, { status: 400 });
    }

    // ── Mode D: Fallback Patient Message ──
    return NextResponse.json(
      {
        verified: false,
        message: 'Direct portal download is currently updating. Please contact our 24/7 desk at 088793 27184 or via WhatsApp for immediate PDF report delivery.',
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      { verified: false, message: 'Verification service error. Please try again shortly.' },
      { status: 500 }
    );
  }
}
