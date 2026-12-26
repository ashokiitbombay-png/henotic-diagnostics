/**
 * Unified WhatsApp booking confirmation message builder for all Henotic Diagnostics
 * service silos and site-wide booking forms.
 *
 * Matches the structured 3-section Health Checkup layout while fixing two mobile
 * WhatsApp rendering bugs:
 *   1. Uses 18-char `WHATSAPP_DIVIDER` so Android/iOS bubbles don't wrap a lone bar.
 *   2. Uses `https://api.whatsapp.com/send?phone=...&text=...` instead of `wa.me`
 *      so Meta's redirector does not corrupt UTF-8 emojis into replacement chars.
 *   3. Avoids `U+FE0F` variation selectors on emojis for consistent mobile glyph rendering.
 */

export const DEFAULT_HENOTIC_WHATSAPP_NUMBER = '918879327184';
export const WHATSAPP_DIVIDER = '━━━━━━━━━━━━━━━━━━';

export interface WhatsAppBookingField {
  icon: string;
  label: string;
  value?: string | number | null;
}

export interface WhatsAppBookingMessageInput {
  title: string;
  priorityBanner?: string | null;
  serviceDetails: WhatsAppBookingField[];
  patientDetails: WhatsAppBookingField[];
  portalName?: string;
}

function sanitizeEmoji(icon: string): string {
  return icon.replace(/\uFE0F/g, '').trim();
}

function formatFieldLines(fields: WhatsAppBookingField[]): string[] {
  const lines: string[] = [];
  for (const field of fields) {
    if (field.value === null || field.value === undefined) continue;
    const text = String(field.value).trim();
    if (!text) continue;
    const icon = sanitizeEmoji(field.icon);
    const label = field.label.trim().replace(/:+$/, '');
    lines.push(`${icon} *${label}:* ${text}`);
  }
  return lines;
}

/**
 * Formats INR offer price (and optional MRP when greater than offer price).
 */
export function formatWhatsAppPrice(
  offerPrice?: number | null,
  mrp?: number | null,
): string | undefined {
  if (typeof offerPrice !== 'number' || !Number.isFinite(offerPrice) || offerPrice <= 0) {
    return undefined;
  }
  const offerText = `₹${Math.round(offerPrice).toLocaleString('en-IN')}`;
  if (typeof mrp === 'number' && Number.isFinite(mrp) && mrp > offerPrice) {
    const mrpText = `₹${Math.round(mrp).toLocaleString('en-IN')}`;
    return `${offerText} (MRP: ${mrpText})`;
  }
  return offerText;
}

/**
 * Builds the standardized 3-section Health Checkup WhatsApp booking message.
 */
export function buildWhatsAppBookingMessage(input: WhatsAppBookingMessageInput): string {
  const cleanTitle = input.title.trim().replace(/^\*+|\*+$/g, '').toUpperCase();
  const portalLabel = (input.portalName || 'Portal').trim();
  const footer = portalLabel.toLowerCase().startsWith('henotic diagnostics')
    ? `Sent via ${portalLabel}`
    : `Sent via Henotic Diagnostics ${portalLabel}`;

  const sections: string[] = [`*${cleanTitle}*`, WHATSAPP_DIVIDER];

  const banner = input.priorityBanner?.trim();
  if (banner) {
    sections.push(`🚨 *${banner.replace(/^\*+|\*+$/g, '')}*`);
  }

  const serviceLines = formatFieldLines(input.serviceDetails);
  if (serviceLines.length > 0) {
    sections.push(...serviceLines, WHATSAPP_DIVIDER);
  }

  const patientLines = formatFieldLines(input.patientDetails);
  if (patientLines.length > 0) {
    sections.push(...patientLines, WHATSAPP_DIVIDER);
  }

  sections.push(footer);
  return sections.join('\n').replace(/\uFE0F/g, '');
}

/**
 * Builds a direct `api.whatsapp.com/send` URL preserving UTF-8 emojis reliably
 * on Android and iOS without passing through the `wa.me` redirector.
 */
export function buildWhatsAppSendUrl(
  message: string,
  phoneNumber: string = DEFAULT_HENOTIC_WHATSAPP_NUMBER,
): string {
  const digits = String(phoneNumber || '').replace(/\D/g, '') || DEFAULT_HENOTIC_WHATSAPP_NUMBER;
  return `https://api.whatsapp.com/send?phone=${digits}&text=${encodeURIComponent(message)}`;
}
