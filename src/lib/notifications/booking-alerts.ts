import nodemailer, { type SendMailOptions } from 'nodemailer';
import { normalizeIndianMobile } from '@/lib/validations/bookingSchema';
import { WHATSAPP_DIVIDER } from '@/lib/whatsapp/booking-message';

export { normalizeIndianMobile };

export const DEFAULT_ADMIN_EMAIL = 'ashokiitbombay@gmail.com';
export const DEFAULT_ADMIN_WHATSAPP = '918879327184';
export const DEFAULT_HELPLINE_DISPLAY = '088793 27184';
export const DEFAULT_CLINIC_ADDRESS =
  '2nd Floor, Millennium Empire Business Park, Plot No 47, Sector 15, Kharghar, Navi Mumbai 410210';

export interface BookingAlertPayload {
  appointmentId: string;
  name: string;
  phone: string;
  service: string;
  email?: string;
  location?: string;
  date?: string;
  time?: string;
  price?: number;
  collectionType?: string;
  age?: string;
  gender?: string;
  notes?: string;
  source?: string;
  channel?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  isTest?: boolean;
  skipPatientNotifications?: boolean;
}

export type AlertDeliveryStatus = 'sent' | 'simulated' | 'skipped' | 'failed';

export interface ChannelAlertResult {
  status: AlertDeliveryStatus;
  recipient?: string;
  provider?: 'smtp' | 'whatsapp' | 'twilio' | 'mock';
  messageId?: string;
  reason?: string;
}

export interface BookingAlertSummary {
  appointmentId: string;
  adminEmail: ChannelAlertResult;
  adminWhatsApp: ChannelAlertResult;
  patientWhatsApp: ChannelAlertResult;
  patientEmail: ChannelAlertResult;
}

export interface AlertConfigurationHealth {
  adminEmail: string;
  adminWhatsAppMasked: string;
  smtpConfigured: boolean;
  whatsappConfigured: boolean;
  whatsappHasToken: boolean;
  whatsappHasEndpoint: boolean;
  whatsappGraphVersion: string;
  twilioConfigured: boolean;
  missingVars: string[];
}

/**
 * Formats a phone number into WhatsApp Cloud API E.164 digits without `+`
 * (e.g. `08879327184`, `9108879327184`, or `+91 88793 27184` -> `918879327184`).
 */
export function toWhatsAppE164(raw: string): string {
  if (!raw || typeof raw !== 'string') return '';
  const local10 = normalizeIndianMobile(raw);
  if (local10) return `91${local10}`;
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('91') && digits.length >= 12) {
    const rest = digits.slice(2).replace(/^0+/, '');
    if (/^[6-9]\d{9}$/.test(rest)) return `91${rest}`;
  }
  if (digits.length >= 10 && digits.length <= 15) return digits;
  return '';
}

function isValidEmail(email?: string): email is string {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function escapeHtml(str: string = ''): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function isPlaceholderSecret(val: string): boolean {
  if (!val) return false;
  return /^(?:<.*>|YOUR_|PASTE_|CHANGE_ME)/i.test(val.trim()) || /<YOUR_|PASTE_THE_|PASTE_YOUR_/i.test(val);
}

let cachedDiscoveredPhone: { wabaId: string; phoneNumberId: string; expiresAt: number } | null = null;

export function resetWhatsAppDiscoveryCache(): void {
  cachedDiscoveredPhone = null;
}

export function formatWhatsAppErrorHint(code?: number, message?: string): string {
  const base = code ? `(${code}) ${message || 'WhatsApp API error'}` : message || 'WhatsApp API error';
  if (code === 131030) {
    return `${base} — Add recipient (+91 8879327184) to Meta WhatsApp API Setup allowed recipient list.`;
  }
  if (code === 131047) {
    return `${base} — 24h customer service window closed; reply to the WhatsApp business number or set an approved WHATSAPP_ADMIN_TEMPLATE_NAME.`;
  }
  if (code === 190) {
    return `${base} — Access token expired or invalid; regenerate a permanent System User token.`;
  }
  if (code === 10 || code === 100 || code === 200) {
    return `${base} — System User lacks WABA asset assignment or whatsapp_business_messaging + whatsapp_business_management permissions.`;
  }
  return base;
}

export function resolveWhatsAppEndpoint(): string | null {
  const directUrl = process.env.WHATSAPP_API_URL?.trim();
  if (directUrl && !isPlaceholderSecret(directUrl)) return directUrl;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  if (!phoneNumberId || isPlaceholderSecret(phoneNumberId)) return null;
  const version = (process.env.WHATSAPP_GRAPH_VERSION || 'v21.0').trim();
  return `https://graph.facebook.com/${version}/${phoneNumberId}/messages`;
}

function resolveWhatsAppToken(): string | null {
  const token = (process.env.WHATSAPP_API_TOKEN || process.env.WHATSAPP_ACCESS_TOKEN || '').trim();
  if (!token || isPlaceholderSecret(token)) return null;
  return token;
}

export async function resolveWhatsAppEndpointAsync(
  token: string | null
): Promise<{ endpoint: string | null; discoveryError?: string }> {
  const staticEndpoint = resolveWhatsAppEndpoint();
  if (staticEndpoint) return { endpoint: staticEndpoint };

  const wabaId = process.env.WHATSAPP_BUSINESS_ACCOUNT_ID?.trim();
  if (!wabaId || isPlaceholderSecret(wabaId) || !token) {
    return { endpoint: null };
  }

  const version = (process.env.WHATSAPP_GRAPH_VERSION || 'v21.0').trim();
  if (cachedDiscoveredPhone && cachedDiscoveredPhone.wabaId === wabaId && cachedDiscoveredPhone.expiresAt > Date.now()) {
    return {
      endpoint: `https://graph.facebook.com/${version}/${cachedDiscoveredPhone.phoneNumberId}/messages`,
    };
  }

  try {
    const res = await fetch(
      `https://graph.facebook.com/${version}/${wabaId}/phone_numbers?fields=id,display_phone_number`,
      {
        method: 'GET',
        headers: { Authorization: `Bearer ${token}` },
        signal: AbortSignal.timeout(8_000),
      }
    );
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const code = typeof data?.error?.code === 'number' ? data.error.code : res.status;
      const msg =
        typeof data?.error?.message === 'string'
          ? data.error.message
          : `WhatsApp WABA HTTP ${res.status}`;
      return { endpoint: null, discoveryError: formatWhatsAppErrorHint(code, msg) };
    }
    const discoveredId =
      Array.isArray(data?.data) && typeof data.data[0]?.id === 'string' ? data.data[0].id.trim() : '';
    if (!discoveredId) {
      return {
        endpoint: null,
        discoveryError: 'No Phone Number ID found under WHATSAPP_BUSINESS_ACCOUNT_ID.',
      };
    }
    cachedDiscoveredPhone = {
      wabaId,
      phoneNumberId: discoveredId,
      expiresAt: Date.now() + 10 * 60_000,
    };
    return { endpoint: `https://graph.facebook.com/${version}/${discoveredId}/messages` };
  } catch (err) {
    return {
      endpoint: null,
      discoveryError: err instanceof Error ? err.message : String(err),
    };
  }
}

export function resolveSmtpConfig() {
  const user = process.env.SMTP_USER?.trim();
  const explicitHost = process.env.SMTP_HOST?.trim();
  const host = explicitHost || (user?.toLowerCase().endsWith('@gmail.com') ? 'smtp.gmail.com' : '');
  const defaultPort = host === 'smtp.gmail.com' ? 465 : 587;
  const port = parseInt(process.env.SMTP_PORT || String(defaultPort), 10) || defaultPort;
  const rawPass = (process.env.SMTP_PASS || process.env.SMTP_PASSWORD || '').trim();
  const pass = isPlaceholderSecret(rawPass) ? '' : rawPass.replace(/\s+/g, '');
  const from = (process.env.SMTP_FROM || user || '').trim();
  return {
    configured: Boolean(host && user && pass),
    host,
    port,
    user,
    pass,
    from,
    isPlaceholderPass: isPlaceholderSecret(rawPass),
  };
}

function isSmtpConnectionError(err: unknown): boolean {
  const code = (err as { code?: string })?.code || '';
  return ['ECONNECTION', 'ETIMEDOUT', 'ESOCKET', 'ECONNREFUSED', 'ENETUNREACH'].includes(code);
}

export async function sendSmtpMail(
  smtp: ReturnType<typeof resolveSmtpConfig>,
  mailOptions: SendMailOptions
) {
  const tryPort = async (port: number) => {
    const transporter = nodemailer.createTransport({
      host: smtp.host,
      port,
      secure: port === 465,
      ...(port === 587 ? { requireTLS: true } : {}),
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
      auth: { user: smtp.user, pass: smtp.pass },
    });
    return transporter.sendMail(mailOptions);
  };

  try {
    return await tryPort(smtp.port);
  } catch (err) {
    if (smtp.host === 'smtp.gmail.com' && (smtp.port === 465 || smtp.port === 587) && isSmtpConnectionError(err)) {
      const fallbackPort = smtp.port === 465 ? 587 : 465;
      console.warn(
        `⚠️ [BOOKING ALERT - SMTP PORT FALLBACK] Primary port ${smtp.port} failed (${err instanceof Error ? err.message : String(err)}); retrying on port ${fallbackPort}.`
      );
      return tryPort(fallbackPort);
    }
    throw err;
  }
}

function maskPhone(e164: string): string {
  if (!e164 || e164.length < 4) return 'unconfigured';
  return `+${e164.slice(0, 2)}******${e164.slice(-4)}`;
}

export function getAlertConfigurationHealth(): AlertConfigurationHealth {
  const smtp = resolveSmtpConfig();
  const waEndpoint = resolveWhatsAppEndpoint();
  const waToken = resolveWhatsAppToken();
  const rawWaToken = (process.env.WHATSAPP_API_TOKEN || process.env.WHATSAPP_ACCESS_TOKEN || '').trim();
  const rawWaPhoneId = (process.env.WHATSAPP_PHONE_NUMBER_ID || '').trim();
  const adminEmail = (process.env.ADMIN_EMAIL || DEFAULT_ADMIN_EMAIL).trim();
  const adminWhatsApp = toWhatsAppE164(process.env.WHATSAPP_ADMIN_PHONE || DEFAULT_ADMIN_WHATSAPP);
  const twilioConfigured = Boolean(
    process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_FROM_NUMBER
  );

  const missingVars: string[] = [];
  if (!waToken) {
    missingVars.push(
      isPlaceholderSecret(rawWaToken) ? 'WHATSAPP_API_TOKEN (placeholder not replaced)' : 'WHATSAPP_API_TOKEN'
    );
  }
  if (!waEndpoint) {
    missingVars.push(
      isPlaceholderSecret(rawWaPhoneId)
        ? 'WHATSAPP_PHONE_NUMBER_ID (placeholder not replaced)'
        : 'WHATSAPP_PHONE_NUMBER_ID (or WHATSAPP_API_URL)'
    );
  }
  if (!smtp.host) missingVars.push('SMTP_HOST');
  if (!smtp.user) missingVars.push('SMTP_USER');
  if (!smtp.pass) {
    missingVars.push(smtp.isPlaceholderPass ? 'SMTP_PASS (placeholder not replaced)' : 'SMTP_PASS');
  }

  return {
    adminEmail,
    adminWhatsAppMasked: maskPhone(adminWhatsApp),
    smtpConfigured: smtp.configured,
    whatsappConfigured: Boolean(waEndpoint && waToken),
    whatsappHasToken: Boolean(waToken),
    whatsappHasEndpoint: Boolean(waEndpoint),
    whatsappGraphVersion: (process.env.WHATSAPP_GRAPH_VERSION || 'v21.0').trim(),
    twilioConfigured,
    missingVars,
  };
}

function formatIstTimestamp(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date());
  } catch {
    return new Date().toISOString();
  }
}

async function postWhatsAppGraph(
  endpoint: string,
  token: string,
  body: Record<string, unknown>
): Promise<{ ok: true; messageId?: string } | { ok: false; code?: number; message: string }> {
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10_000),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const code = typeof data?.error?.code === 'number' ? data.error.code : res.status;
      const message =
        typeof data?.error?.message === 'string'
          ? data.error.message
          : `WhatsApp Cloud API HTTP ${res.status}`;
      return { ok: false, code, message };
    }
    const messageId = Array.isArray(data?.messages) ? data.messages[0]?.id : undefined;
    return { ok: true, messageId };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : String(err),
    };
  }
}

function buildAdminWhatsAppText(payload: BookingAlertPayload, istTime: string): string {
  const local10 = normalizeIndianMobile(payload.phone);
  const displayPhone = local10 ? `+91 ${local10}` : payload.phone;
  const ageGender = [payload.age ? `${payload.age} yrs` : null, payload.gender || null]
    .filter(Boolean)
    .join(' / ');

  return [
    payload.isTest ? '🧪 *[TEST ALERT] HENOTIC DIAGNOSTICS BOOKING*' : '🚨 *NEW PRIORITY APPOINTMENT BOOKING*',
    WHATSAPP_DIVIDER,
    `🆔 *Booking ID:* ${payload.appointmentId}`,
    `👤 *Patient:* ${payload.name}`,
    `📱 *Mobile:* ${displayPhone}`,
    payload.email ? `📧 *Email:* ${payload.email}` : null,
    ageGender ? `🩺 *Age / Gender:* ${ageGender}` : null,
    `🔬 *Test / Scan:* ${payload.service}`,
    typeof payload.price === 'number' ? `💰 *Price:* ₹${payload.price.toLocaleString('en-IN')}` : null,
    `🏥 *Center / Area:* ${payload.location || 'Kharghar / General'}`,
    `📅 *Date:* ${payload.date || 'Earliest Available'}`,
    `⏰ *Time Slot:* ${payload.time || 'Earliest Slot'}`,
    payload.collectionType ? `🏠 *Collection:* ${payload.collectionType}` : null,
    payload.notes ? `📝 *Notes:* ${payload.notes}` : null,
    payload.source || payload.channel ? `🌐 *Source:* ${[payload.channel, payload.source].filter(Boolean).join(' · ')}` : null,
    `🕒 *Booked At (IST):* ${istTime}`,
    WHATSAPP_DIVIDER,
    local10 ? `Quick WhatsApp Patient: https://wa.me/91${local10}` : null,
  ]
    .filter(Boolean)
    .join('\n');
}

function buildAdminEmailContent(payload: BookingAlertPayload, istTime: string) {
  const local10 = normalizeIndianMobile(payload.phone);
  const telHref = local10 ? `tel:+91${local10}` : `tel:${payload.phone.replace(/[^\d+]/g, '')}`;
  const waHref = local10 ? `https://wa.me/91${local10}` : '';

  const safeId = escapeHtml(payload.appointmentId);
  const safeName = escapeHtml(payload.name);
  const safePhone = escapeHtml(local10 ? `+91 ${local10}` : payload.phone);
  const safeEmail = isValidEmail(payload.email) ? escapeHtml(payload.email.trim()) : 'Not provided';
  const safeService = escapeHtml(payload.service);
  const safeLocation = escapeHtml(payload.location || 'Kharghar Flagship / General');
  const safeDate = escapeHtml(payload.date || 'Earliest Available');
  const safeTime = escapeHtml(payload.time || 'Earliest Slot');
  const safePrice =
    typeof payload.price === 'number' ? `₹${payload.price.toLocaleString('en-IN')}` : 'As per rate card';
  const safeCollection = escapeHtml(payload.collectionType || 'Not specified');
  const ageGender = [payload.age ? `${payload.age} yrs` : null, payload.gender || null]
    .filter(Boolean)
    .join(' / ');
  const safeAgeGender = ageGender ? escapeHtml(ageGender) : 'Not provided';
  const safeNotes = payload.notes ? escapeHtml(payload.notes) : 'None';
  const safeOrigin = escapeHtml([payload.channel, payload.source].filter(Boolean).join(' · ') || 'Website Portal');
  const safeUtm = escapeHtml(
    [payload.utmSource, payload.utmMedium, payload.utmCampaign].filter(Boolean).join(' / ') || 'Direct / Organic'
  );
  const safeIst = escapeHtml(istTime);

  const prefix = payload.isTest ? '[TEST ALERT] ' : '';
  const subject = `${prefix}🚨 NEW PRIORITY BOOKING - ${payload.name} (${payload.service}) [${payload.appointmentId}]`;

  const rows: Array<[string, string]> = [
    ['Appointment ID', `<strong>${safeId}</strong>`],
    ['Patient Name', `<strong>${safeName}</strong>`],
    ['Mobile Phone', `<a href="${escapeHtml(telHref)}" style="color:#0f172a;font-weight:bold;text-decoration:none;">${safePhone}</a>`],
    ['Patient Email', safeEmail],
    ['Age / Gender', safeAgeGender],
    ['Selected Scan / Test', `<strong>${safeService}</strong>`],
    ['Estimated / Offer Price', safePrice],
    ['Clinic / Location', safeLocation],
    ['Preferred Date', safeDate],
    ['Preferred Time Slot', safeTime],
    ['Collection Mode', safeCollection],
    ['Notes', safeNotes],
    ['Portal Channel / Page', safeOrigin],
    ['UTM Attribution', safeUtm],
    ['Booked At (IST)', safeIst],
  ];

  const tableRowsHtml = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 12px;background-color:#f8fafc;font-weight:bold;width:36%;color:#334155;border:1px solid #cbd5e1;font-size:13px;">${label}</td>
          <td style="padding:10px 12px;color:#0f172a;border:1px solid #cbd5e1;font-size:14px;">${val}</td>
        </tr>`
    )
    .join('');

  const html = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;">
      <div style="background:linear-gradient(135deg,#0f172a 0%,#312e81 60%,#701a75 100%);padding:22px 24px;color:#ffffff;">
        <div style="font-size:11px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:#fde68a;margin-bottom:6px;">
          ${payload.isTest ? 'Diagnostic Alert System Test' : 'Henotic Diagnostics • Priority Booking Alert'}
        </div>
        <h2 style="margin:0;font-size:20px;line-height:1.3;">${safeService} — ${safeName}</h2>
        <p style="margin:6px 0 0;font-size:13px;color:#e2e8f0;">Ref: ${safeId} • ${safeIst}</p>
      </div>
      <div style="padding:20px 24px;">
        <div style="margin-bottom:18px;">
          <a href="${escapeHtml(telHref)}" style="display:inline-block;background:#0f172a;color:#ffffff;padding:10px 16px;border-radius:10px;text-decoration:none;font-weight:700;font-size:13px;margin-right:8px;">
            Call Patient (${safePhone})
          </a>
          ${
            waHref
              ? `<a href="${escapeHtml(waHref)}" style="display:inline-block;background:#059669;color:#ffffff;padding:10px 16px;border-radius:10px;text-decoration:none;font-weight:700;font-size:13px;">WhatsApp Patient</a>`
              : ''
          }
        </div>
        <table style="border-collapse:collapse;width:100%;">${tableRowsHtml}</table>
        <p style="color:#64748b;font-size:12px;margin:20px 0 0;text-align:center;">
          Henotic Diagnostics Unified Alert System • Helpline ${DEFAULT_HELPLINE_DISPLAY}
        </p>
      </div>
    </div>`;

  const text = [
    `${prefix}NEW APPOINTMENT BOOKING ALERT - HENOTIC DIAGNOSTICS`,
    `Appointment ID: ${payload.appointmentId}`,
    `Patient: ${payload.name}`,
    `Phone: ${local10 ? `+91 ${local10}` : payload.phone}`,
    `Email: ${isValidEmail(payload.email) ? payload.email.trim() : 'Not provided'}`,
    ageGender ? `Age / Gender: ${ageGender}` : null,
    `Service: ${payload.service}`,
    `Price: ${safePrice}`,
    `Center / Location: ${payload.location || 'Kharghar Flagship / General'}`,
    `Date: ${payload.date || 'Earliest Available'}`,
    `Time: ${payload.time || 'Earliest Slot'}`,
    `Collection Mode: ${payload.collectionType || 'Not specified'}`,
    payload.notes ? `Notes: ${payload.notes}` : null,
    `Source: ${[payload.channel, payload.source].filter(Boolean).join(' · ') || 'Website Portal'}`,
    `Booked At (IST): ${istTime}`,
  ]
    .filter(Boolean)
    .join('\n');

  return { subject, html, text };
}

function buildPatientEmailContent(payload: BookingAlertPayload) {
  const safeName = escapeHtml(payload.name);
  const safeService = escapeHtml(payload.service);
  const safeId = escapeHtml(payload.appointmentId);
  const safeLocation = escapeHtml(payload.location || DEFAULT_CLINIC_ADDRESS);
  const safeDate = escapeHtml(payload.date || 'Earliest Available Slot');
  const safeTime = escapeHtml(payload.time || 'Our team will confirm your exact slot');

  const subject = `Appointment Request Received: ${payload.service} [${payload.appointmentId}] — Henotic Diagnostics`;
  const html = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;background:#ffffff;">
      <div style="background:linear-gradient(135deg,#0f172a 0%,#4c1d95 100%);padding:22px 24px;color:#ffffff;">
        <div style="font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:#a7f3d0;">
          Henotic Diagnostics • NABL &amp; ISO Accredited
        </div>
        <h2 style="margin:6px 0 0;font-size:20px;">Appointment Request Received</h2>
      </div>
      <div style="padding:22px 24px;color:#0f172a;font-size:14px;line-height:1.6;">
        <p style="margin-top:0;">Dear <strong>${safeName}</strong>,</p>
        <p>Thank you for booking with <strong>Henotic Diagnostics</strong>. Our clinical coordination desk has received your appointment request and will reach out shortly to confirm your slot.</p>
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin:16px 0;">
          <p style="margin:4px 0;"><strong>Reference ID:</strong> ${safeId}</p>
          <p style="margin:4px 0;"><strong>Test / Package:</strong> ${safeService}</p>
          <p style="margin:4px 0;"><strong>Center / Area:</strong> ${safeLocation}</p>
          <p style="margin:4px 0;"><strong>Preferred Date:</strong> ${safeDate}</p>
          <p style="margin:4px 0;"><strong>Preferred Time:</strong> ${safeTime}</p>
        </div>
        <p>Need urgent assistance? Call us 24/7 at <a href="tel:08879327184" style="color:#4c1d95;font-weight:700;">${DEFAULT_HELPLINE_DISPLAY}</a> or message us on <a href="https://wa.me/918879327184" style="color:#059669;font-weight:700;">WhatsApp</a>.</p>
        <p style="color:#64748b;font-size:12px;margin-bottom:0;">${DEFAULT_CLINIC_ADDRESS}</p>
      </div>
    </div>`;

  const text = [
    `Dear ${payload.name},`,
    `Thank you for booking ${payload.service} with Henotic Diagnostics.`,
    `Reference ID: ${payload.appointmentId}`,
    `Center / Area: ${payload.location || DEFAULT_CLINIC_ADDRESS}`,
    `Preferred Date: ${payload.date || 'Earliest Available Slot'}`,
    `Preferred Time: ${payload.time || 'Our team will confirm your exact slot'}`,
    `24/7 Helpline: ${DEFAULT_HELPLINE_DISPLAY} | WhatsApp: https://wa.me/918879327184`,
  ].join('\n');

  return { subject, html, text };
}

async function sendAdminEmailAlert(
  payload: BookingAlertPayload,
  istTime: string
): Promise<ChannelAlertResult> {
  const adminEmail = (process.env.ADMIN_EMAIL || DEFAULT_ADMIN_EMAIL).trim();
  const smtp = resolveSmtpConfig();

  if (!smtp.configured || !smtp.host || !smtp.user) {
    console.warn(
      `⚠️ [BOOKING ALERT - EMAIL SIMULATED] SMTP credentials incomplete. Intended admin alert -> ${adminEmail} (${payload.appointmentId})`
    );
    return {
      status: 'simulated',
      recipient: adminEmail,
      provider: 'mock',
      reason: 'SMTP_HOST/SMTP_USER/SMTP_PASS not configured',
    };
  }

  const { subject, html, text } = buildAdminEmailContent(payload, istTime);

  try {
    const info = await sendSmtpMail(smtp, {
      from: `"Henotic Diagnostics Alerts" <${smtp.from}>`,
      to: adminEmail,
      replyTo: isValidEmail(payload.email) ? payload.email.trim() : undefined,
      subject,
      text,
      html,
    });

    console.log(`✅ [BOOKING ALERT - EMAIL SENT] Admin alert delivered to ${adminEmail} (${payload.appointmentId}) [${info?.messageId || 'sent'}]`);
    return {
      status: 'sent',
      recipient: adminEmail,
      provider: 'smtp',
      messageId: info?.messageId,
    };
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    console.error(`❌ [BOOKING ALERT - EMAIL FAILED] ${adminEmail}:`, reason);
    return {
      status: 'failed',
      recipient: adminEmail,
      provider: 'smtp',
      reason,
    };
  }
}

async function sendPatientEmailAlert(payload: BookingAlertPayload): Promise<ChannelAlertResult> {
  if (payload.skipPatientNotifications || payload.isTest) {
    return { status: 'skipped', reason: 'Skipped for test alert' };
  }
  if (!isValidEmail(payload.email)) {
    return { status: 'skipped', reason: 'No valid patient email provided' };
  }

  const smtp = resolveSmtpConfig();
  const to = payload.email.trim();
  if (!smtp.configured || !smtp.host || !smtp.user) {
    return {
      status: 'simulated',
      recipient: to,
      provider: 'mock',
      reason: 'SMTP credentials not configured',
    };
  }

  const { subject, html, text } = buildPatientEmailContent(payload);
  try {
    const info = await sendSmtpMail(smtp, {
      from: `"Henotic Diagnostics" <${smtp.from}>`,
      to,
      subject,
      text,
      html,
    });
    return {
      status: 'sent',
      recipient: to,
      provider: 'smtp',
      messageId: info?.messageId,
    };
  } catch (err) {
    return {
      status: 'failed',
      recipient: to,
      provider: 'smtp',
      reason: err instanceof Error ? err.message : String(err),
    };
  }
}

function sanitizeTemplateParam(value: string, maxLen: number): string {
  const collapsed = (value || '').replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
  return (collapsed || '-').slice(0, maxLen);
}

async function sendAdminWhatsAppAlert(
  payload: BookingAlertPayload,
  istTime: string
): Promise<ChannelAlertResult> {
  const recipient = toWhatsAppE164(process.env.WHATSAPP_ADMIN_PHONE || DEFAULT_ADMIN_WHATSAPP);
  const token = resolveWhatsAppToken();
  const { endpoint, discoveryError } = await resolveWhatsAppEndpointAsync(token);
  const textBody = buildAdminWhatsAppText(payload, istTime);

  if (!endpoint || !token || !recipient) {
    if (discoveryError && token && recipient) {
      const reason = `Could not resolve Phone Number ID from WABA: ${discoveryError}`;
      console.error(`❌ [BOOKING ALERT - WHATSAPP ADMIN FAILED] +${recipient}: ${reason}`);
      return {
        status: 'failed',
        recipient,
        provider: 'whatsapp',
        reason,
      };
    }
    console.warn(
      `⚠️ [BOOKING ALERT - WHATSAPP ADMIN SIMULATED] Credentials incomplete. Intended -> +${recipient || DEFAULT_ADMIN_WHATSAPP} (${payload.appointmentId})`
    );
    return {
      status: 'simulated',
      recipient: recipient || DEFAULT_ADMIN_WHATSAPP,
      provider: 'mock',
      reason: !token
        ? 'WHATSAPP_API_TOKEN not configured'
        : !endpoint
        ? 'WHATSAPP_PHONE_NUMBER_ID / WHATSAPP_API_URL not configured'
        : 'Invalid WHATSAPP_ADMIN_PHONE',
    };
  }

  const templateName = process.env.WHATSAPP_ADMIN_TEMPLATE_NAME?.trim();
  if (templateName) {
    const paramOverride = process.env.WHATSAPP_ADMIN_TEMPLATE_PARAMS?.trim();
    const isZeroParamTemplate = templateName.toLowerCase() === 'hello_world' || paramOverride === '0';
    const isThreeParamTemplate =
      !isZeroParamTemplate &&
      (paramOverride === '3' ||
        (paramOverride !== '4' &&
          paramOverride !== '5' &&
          templateName.toLowerCase() === 'booking_confirmation'));
    const isFiveParamTemplate = !isZeroParamTemplate && !isThreeParamTemplate && paramOverride === '5';
    const langCode = isZeroParamTemplate
      ? process.env.WHATSAPP_TEMPLATE_LANG?.trim() || 'en_US'
      : process.env.WHATSAPP_TEMPLATE_LANG?.trim() || 'en';
    const templatePayload: Record<string, unknown> = {
      name: templateName,
      language: { code: langCode },
    };
    if (!isZeroParamTemplate) {
      const localPhone = normalizeIndianMobile(payload.phone) || payload.phone;
      const scheduleText = [payload.date || 'Earliest Date', payload.time || null]
        .filter(Boolean)
        .join(' ');
      const bodyParams = isThreeParamTemplate
        ? [
            { type: 'text', text: sanitizeTemplateParam(`Admin — ${payload.name} (+91 ${localPhone})`, 80) },
            { type: 'text', text: sanitizeTemplateParam(`${payload.service} (${payload.location || 'Kharghar'})`, 90) },
            { type: 'text', text: sanitizeTemplateParam(`${scheduleText} | Ref ${payload.appointmentId}`, 80) },
          ]
        : isFiveParamTemplate
        ? [
            { type: 'text', text: sanitizeTemplateParam(payload.appointmentId, 30) },
            { type: 'text', text: sanitizeTemplateParam(payload.name, 60) },
            { type: 'text', text: sanitizeTemplateParam(`+91 ${localPhone}`, 24) },
            { type: 'text', text: sanitizeTemplateParam(payload.service, 80) },
            { type: 'text', text: sanitizeTemplateParam(`${payload.location || 'Kharghar'} · ${scheduleText}`, 90) },
          ]
        : [
            { type: 'text', text: sanitizeTemplateParam(payload.name, 60) },
            { type: 'text', text: sanitizeTemplateParam(payload.service, 80) },
            { type: 'text', text: sanitizeTemplateParam(localPhone, 20) },
            {
              type: 'text',
              text: sanitizeTemplateParam(
                `${payload.location || 'Kharghar'} · ${scheduleText} | Ref ${payload.appointmentId}`,
                90
              ),
            },
          ];
      templatePayload.components = [{ type: 'body', parameters: bodyParams }];
    }

    const templateRes = await postWhatsAppGraph(endpoint, token, {
      messaging_product: 'whatsapp',
      to: recipient,
      type: 'template',
      template: templatePayload,
    });
    if (templateRes.ok) {
      console.log(`✅ [BOOKING ALERT - WHATSAPP ADMIN SENT] Template alert -> +${recipient} (${payload.appointmentId})`);
      return {
        status: 'sent',
        recipient,
        provider: 'whatsapp',
        messageId: templateRes.messageId,
      };
    }
    console.warn(
      `⚠️ [BOOKING ALERT - WHATSAPP ADMIN TEMPLATE FALLBACK] ${templateRes.code ?? ''} ${templateRes.message}; falling back to text.`
    );
  }

  const textRes = await postWhatsAppGraph(endpoint, token, {
    messaging_product: 'whatsapp',
    to: recipient,
    type: 'text',
    text: {
      preview_url: false,
      body: textBody,
    },
  });

  if (textRes.ok) {
    console.log(`✅ [BOOKING ALERT - WHATSAPP ADMIN SENT] Text alert -> +${recipient} (${payload.appointmentId})`);
    return {
      status: 'sent',
      recipient,
      provider: 'whatsapp',
      messageId: textRes.messageId,
    };
  }

  const failureReason = formatWhatsAppErrorHint(textRes.code, textRes.message);
  console.error(
    `❌ [BOOKING ALERT - WHATSAPP ADMIN FAILED] +${recipient}: ${failureReason}`
  );
  return {
    status: 'failed',
    recipient,
    provider: 'whatsapp',
    reason: failureReason,
  };
}

async function sendTwilioSmsFallback(toE164: string, messageText: string): Promise<ChannelAlertResult> {
  const sid = process.env.TWILIO_ACCOUNT_SID?.trim();
  const authToken = process.env.TWILIO_AUTH_TOKEN?.trim();
  const from = process.env.TWILIO_FROM_NUMBER?.trim();
  if (!sid || !authToken || !from) {
    return {
      status: 'simulated',
      recipient: toE164,
      provider: 'mock',
      reason: 'WhatsApp & Twilio credentials not configured',
    };
  }

  try {
    const authHeader = 'Basic ' + Buffer.from(`${sid}:${authToken}`).toString('base64');
    const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
      method: 'POST',
      headers: {
        Authorization: authHeader,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        To: `+${toE164}`,
        From: from,
        Body: messageText,
      }).toString(),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) {
      return { status: 'sent', recipient: toE164, provider: 'twilio' };
    }
    return {
      status: 'failed',
      recipient: toE164,
      provider: 'twilio',
      reason: `Twilio HTTP ${res.status}`,
    };
  } catch (err) {
    return {
      status: 'failed',
      recipient: toE164,
      provider: 'twilio',
      reason: err instanceof Error ? err.message : String(err),
    };
  }
}

async function sendPatientWhatsAppConfirmation(payload: BookingAlertPayload): Promise<ChannelAlertResult> {
  if (payload.skipPatientNotifications || payload.isTest) {
    return { status: 'skipped', reason: 'Skipped for test alert' };
  }

  const recipient = toWhatsAppE164(payload.phone);
  if (!recipient) {
    return { status: 'skipped', reason: 'Invalid patient mobile number' };
  }

  const locationText = payload.location || 'Henotic Diagnostics Kharghar';
  const confirmText = `Dear ${payload.name}, your appointment request for ${payload.service} at ${locationText} (${payload.date || 'Earliest Slot'}${payload.time ? `, ${payload.time}` : ''}) has been received! Ref: ${payload.appointmentId}. Helpline: ${DEFAULT_HELPLINE_DISPLAY}.`;

  const token = resolveWhatsAppToken();
  const { endpoint } = await resolveWhatsAppEndpointAsync(token);

  if (!endpoint || !token) {
    return sendTwilioSmsFallback(recipient, confirmText);
  }

  const templateName = (process.env.WHATSAPP_PATIENT_TEMPLATE_NAME || 'booking_confirmation').trim();
  const patientWhenWhere =
    [payload.date, payload.time, locationText].filter(Boolean).join(', ') || locationText;
  const templateRes = await postWhatsAppGraph(endpoint, token, {
    messaging_product: 'whatsapp',
    to: recipient,
    type: 'template',
    template: {
      name: templateName,
      language: { code: (process.env.WHATSAPP_TEMPLATE_LANG || 'en').trim() },
      components: [
        {
          type: 'body',
          parameters: [
            { type: 'text', text: sanitizeTemplateParam(payload.name, 60) },
            { type: 'text', text: sanitizeTemplateParam(payload.service, 80) },
            { type: 'text', text: sanitizeTemplateParam(patientWhenWhere, 80) },
          ],
        },
      ],
    },
  });

  if (templateRes.ok) {
    return {
      status: 'sent',
      recipient,
      provider: 'whatsapp',
      messageId: templateRes.messageId,
    };
  }

  // Fallback to text message if template is missing/unapproved (e.g. 132001 / 131009 / 100)
  const textRes = await postWhatsAppGraph(endpoint, token, {
    messaging_product: 'whatsapp',
    to: recipient,
    type: 'text',
    text: { preview_url: false, body: confirmText },
  });

  if (textRes.ok) {
    return {
      status: 'sent',
      recipient,
      provider: 'whatsapp',
      messageId: textRes.messageId,
    };
  }

  const twilioFallback = await sendTwilioSmsFallback(recipient, confirmText);
  if (twilioFallback.status === 'sent') return twilioFallback;

  return {
    status: 'failed',
    recipient,
    provider: 'whatsapp',
    reason: formatWhatsAppErrorHint(templateRes.code, templateRes.message),
  };
}

function unwrapSettled(
  result: PromiseSettledResult<ChannelAlertResult>,
  fallbackRecipient?: string
): ChannelAlertResult {
  if (result.status === 'fulfilled') return result.value;
  return {
    status: 'failed',
    recipient: fallbackRecipient,
    reason: result.reason instanceof Error ? result.reason.message : String(result.reason),
  };
}

/**
 * Fans out booking alerts across Admin Email (`ashokiitbombay@gmail.com`),
 * Admin WhatsApp (`918879327184`), Patient WhatsApp/SMS confirmation,
 * and Patient confirmation email. Never throws.
 */
export async function sendBookingAlerts(payload: BookingAlertPayload): Promise<BookingAlertSummary> {
  const istTime = formatIstTimestamp();
  const [adminEmailRes, adminWaRes, patientWaRes, patientEmailRes] = await Promise.allSettled([
    sendAdminEmailAlert(payload, istTime),
    sendAdminWhatsAppAlert(payload, istTime),
    sendPatientWhatsAppConfirmation(payload),
    sendPatientEmailAlert(payload),
  ]);

  return {
    appointmentId: payload.appointmentId,
    adminEmail: unwrapSettled(adminEmailRes, process.env.ADMIN_EMAIL || DEFAULT_ADMIN_EMAIL),
    adminWhatsApp: unwrapSettled(adminWaRes, process.env.WHATSAPP_ADMIN_PHONE || DEFAULT_ADMIN_WHATSAPP),
    patientWhatsApp: unwrapSettled(patientWaRes, payload.phone),
    patientEmail: unwrapSettled(patientEmailRes, payload.email),
  };
}

export interface PaymentReceiptNotificationPayload {
  receiptId: string;
  orderId?: string;
  utrReference?: string;
  amount: number;
  serviceName: string;
  paymentMethodLabel?: string;
  patientName?: string;
  patientPhone?: string;
  patientEmail?: string;
  verifiedAt?: string;
}

export interface PaymentReceiptNotificationSummary {
  receiptId: string;
  patientEmail: ChannelAlertResult;
  patientWhatsApp: ChannelAlertResult;
  patientWhatsAppReceiptUrl: string;
}

function formatInrPlain(amount: number): string {
  const num = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `₹${num.toLocaleString('en-IN')}`;
}

/**
 * Builds a pre-filled WhatsApp Web / API link so staff can dispatch an official
 * verified payment receipt directly to the patient in 1 click.
 */
export function buildPatientPaymentReceiptWhatsAppUrl(params: {
  patientPhone?: string;
  patientName?: string;
  serviceName?: string;
  amount: number;
  receiptId: string;
  utrReference?: string;
  paymentMethodLabel?: string;
  verifiedAt?: string;
}): string {
  const lines = [
    '*OFFICIAL PAYMENT RECEIPT — HENOTIC DIAGNOSTICS*',
    WHATSAPP_DIVIDER,
    'Status: *PAID & VERIFIED*',
    `Receipt ID: ${params.receiptId}`,
    params.utrReference ? `UTR / Payment Ref: ${params.utrReference}` : null,
    `Amount Received: ${formatInrPlain(params.amount)}`,
    params.paymentMethodLabel ? `Payment Mode: ${params.paymentMethodLabel}` : null,
    params.serviceName ? `Test / Service: ${params.serviceName}` : null,
    params.patientName ? `Patient: ${params.patientName}` : null,
    params.verifiedAt
      ? `Verified At: ${new Date(params.verifiedAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })}`
      : null,
    WHATSAPP_DIVIDER,
    `Beneficiary: Henotic Healthcare`,
    `24/7 Helpline: ${DEFAULT_HELPLINE_DISPLAY}`,
    'Thank you for choosing Henotic Diagnostics!',
  ].filter(Boolean);

  const encodedText = encodeURIComponent(lines.join('\n'));
  const e164 = params.patientPhone ? toWhatsAppE164(params.patientPhone) : '';
  return e164
    ? `https://api.whatsapp.com/send?phone=${e164}&text=${encodedText}`
    : `https://api.whatsapp.com/send?text=${encodedText}`;
}

async function sendPatientPaymentReceiptEmail(
  payload: PaymentReceiptNotificationPayload
): Promise<ChannelAlertResult> {
  if (!isValidEmail(payload.patientEmail)) {
    return { status: 'skipped', reason: 'No valid patient email provided' };
  }

  const smtp = resolveSmtpConfig();
  const to = payload.patientEmail.trim();
  if (!smtp.configured || !smtp.host || !smtp.user) {
    return {
      status: 'simulated',
      recipient: to,
      provider: 'mock',
      reason: 'SMTP credentials not configured',
    };
  }

  const safeName = escapeHtml(payload.patientName || 'Valued Patient');
  const safeService = escapeHtml(payload.serviceName || 'Diagnostic Service');
  const safeReceipt = escapeHtml(payload.receiptId);
  const safeUtr = escapeHtml(payload.utrReference || payload.receiptId);
  const safeMode = escapeHtml(payload.paymentMethodLabel || 'Online Payment');
  const amountText = formatInrPlain(payload.amount);
  const verifiedText = payload.verifiedAt
    ? new Date(payload.verifiedAt).toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        dateStyle: 'medium',
        timeStyle: 'short',
      })
    : formatIstTimestamp();

  const subject = `Payment Verified & Receipt Issued: ${amountText} [${payload.receiptId}] — Henotic Diagnostics`;
  const html = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;background:#ffffff;">
      <div style="background:linear-gradient(135deg,#065f46 0%,#0f766e 100%);padding:22px 24px;color:#ffffff;">
        <div style="font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:#a7f3d0;">
          Henotic Healthcare &bull; Official Payment Receipt
        </div>
        <h2 style="margin:6px 0 0;font-size:20px;">Payment Verified (${amountText})</h2>
      </div>
      <div style="padding:22px 24px;color:#0f172a;font-size:14px;line-height:1.6;">
        <p style="margin-top:0;">Dear <strong>${safeName}</strong>,</p>
        <p>We confirm that your payment has been verified by our accounts team and marked as <strong>PAID &amp; VERIFIED</strong>.</p>
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin:16px 0;">
          <p style="margin:4px 0;"><strong>Receipt ID:</strong> ${safeReceipt}</p>
          <p style="margin:4px 0;"><strong>UTR / Payment Ref:</strong> ${safeUtr}</p>
          <p style="margin:4px 0;"><strong>Amount Received:</strong> ${amountText}</p>
          <p style="margin:4px 0;"><strong>Payment Mode:</strong> ${safeMode}</p>
          <p style="margin:4px 0;"><strong>Test / Service:</strong> ${safeService}</p>
          <p style="margin:4px 0;"><strong>Verified At (IST):</strong> ${escapeHtml(verifiedText)}</p>
        </div>
        <p>For appointment coordination or GST invoice queries, call <a href="tel:08879327184" style="color:#0f766e;font-weight:700;">${DEFAULT_HELPLINE_DISPLAY}</a> or message <a href="https://wa.me/918879327184" style="color:#059669;font-weight:700;">WhatsApp</a>.</p>
        <p style="color:#64748b;font-size:12px;margin-bottom:0;">${DEFAULT_CLINIC_ADDRESS}</p>
      </div>
    </div>`;

  const text = [
    `OFFICIAL PAYMENT RECEIPT — HENOTIC DIAGNOSTICS`,
    `Dear ${payload.patientName || 'Valued Patient'},`,
    `Your payment of ${amountText} has been verified (Status: PAID & VERIFIED).`,
    `Receipt ID: ${payload.receiptId}`,
    `UTR / Payment Ref: ${payload.utrReference || payload.receiptId}`,
    `Payment Mode: ${payload.paymentMethodLabel || 'Online Payment'}`,
    `Test / Service: ${payload.serviceName || 'Diagnostic Service'}`,
    `Verified At (IST): ${verifiedText}`,
    `24/7 Helpline: ${DEFAULT_HELPLINE_DISPLAY}`,
  ].join('\n');

  try {
    const info = await sendSmtpMail(smtp, {
      from: `"Henotic Diagnostics Billing" <${smtp.from}>`,
      to,
      subject,
      text,
      html,
    });
    return {
      status: 'sent',
      recipient: to,
      provider: 'smtp',
      messageId: info?.messageId,
    };
  } catch (err) {
    return {
      status: 'failed',
      recipient: to,
      provider: 'smtp',
      reason: err instanceof Error ? err.message : String(err),
    };
  }
}

async function sendPatientPaymentReceiptWhatsApp(
  payload: PaymentReceiptNotificationPayload
): Promise<ChannelAlertResult> {
  const recipient = payload.patientPhone ? toWhatsAppE164(payload.patientPhone) : '';
  if (!recipient) {
    return { status: 'skipped', reason: 'Invalid patient mobile number' };
  }

  const messageText = `Official Payment Receipt — Henotic Diagnostics: Your payment of ${formatInrPlain(payload.amount)} for ${payload.serviceName} (Ref: ${payload.receiptId}${payload.utrReference ? `, UTR: ${payload.utrReference}` : ''}) is VERIFIED & PAID. Helpline: ${DEFAULT_HELPLINE_DISPLAY}.`;

  const token = resolveWhatsAppToken();
  const { endpoint } = await resolveWhatsAppEndpointAsync(token);

  if (!endpoint || !token) {
    return sendTwilioSmsFallback(recipient, messageText);
  }

  const textRes = await postWhatsAppGraph(endpoint, token, {
    messaging_product: 'whatsapp',
    to: recipient,
    type: 'text',
    text: { preview_url: false, body: messageText },
  });

  if (textRes.ok) {
    return {
      status: 'sent',
      recipient,
      provider: 'whatsapp',
      messageId: textRes.messageId,
    };
  }

  const twilioFallback = await sendTwilioSmsFallback(recipient, messageText);
  if (twilioFallback.status === 'sent') return twilioFallback;

  return {
    status: 'failed',
    recipient,
    provider: 'whatsapp',
    reason: formatWhatsAppErrorHint(textRes.code, textRes.message),
  };
}

/**
 * Dispatches verified payment receipt confirmation to the patient via Email and
 * WhatsApp/SMS (never throws) and returns a 1-click WhatsApp receipt dispatch link.
 */
export async function sendPaymentVerifiedReceipt(
  payload: PaymentReceiptNotificationPayload
): Promise<PaymentReceiptNotificationSummary> {
  const patientWhatsAppReceiptUrl = buildPatientPaymentReceiptWhatsAppUrl({
    patientPhone: payload.patientPhone,
    patientName: payload.patientName,
    serviceName: payload.serviceName,
    amount: payload.amount,
    receiptId: payload.receiptId,
    utrReference: payload.utrReference,
    paymentMethodLabel: payload.paymentMethodLabel,
    verifiedAt: payload.verifiedAt,
  });

  const [emailRes, waRes] = await Promise.allSettled([
    sendPatientPaymentReceiptEmail(payload),
    sendPatientPaymentReceiptWhatsApp(payload),
  ]);

  return {
    receiptId: payload.receiptId,
    patientEmail: unwrapSettled(emailRes, payload.patientEmail),
    patientWhatsApp: unwrapSettled(waRes, payload.patientPhone),
    patientWhatsAppReceiptUrl,
  };
}
