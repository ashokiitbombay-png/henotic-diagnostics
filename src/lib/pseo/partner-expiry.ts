/**
 * Partner verification expiry scanner (15-day warning window before the
 * 90-day quality-gate auto-unpublish / `410 Gone` threshold).
 */
import fs from 'node:fs';
import path from 'node:path';
import {
  PARTNER_VERIFICATION_MAX_AGE_DAYS,
  listPartners,
  type VerifiedPartnerRecord,
} from './partner-coverage';

export const PARTNER_EXPIRY_WARNING_START_DAYS = 75;
export const PARTNER_EXPIRY_WARNING_END_DAYS = 89;
export const PARTNER_EXPIRY_CUTOFF_DAYS = PARTNER_VERIFICATION_MAX_AGE_DAYS;

const DAY_MS = 86_400_000;

export interface PartnerExpiryItem {
  slug: string;
  name: string;
  locality: string;
  pincode: string;
  region: string;
  verifiedAt: string;
  daysSinceVerified: number;
  daysUntilExpiry: number;
  severity: 'warning' | 'expired';
  serviceSlug?: string;
}

export interface PartnerExpiryScanReport {
  scannedAt: string;
  warningWindowDays: [number, number];
  cutoffDays: number;
  totalActivePartners: number;
  healthyCount: number;
  expiringSoon: PartnerExpiryItem[];
  expired: PartnerExpiryItem[];
}

export type ScannablePartnerRecord = Pick<
  VerifiedPartnerRecord,
  'slug' | 'name' | 'locality' | 'pincode' | 'region' | 'verifiedAt' | 'isActive'
> & {
  serviceSlug?: string;
};

/**
 * Scans active partners / partner-services for `verifiedAt` timestamps aged
 * 75–89 days (warning window) or >= 90 days / invalid (expired).
 */
export function scanExpiringPartnerVerifications(
  partners: readonly ScannablePartnerRecord[] = listPartners(),
  now: Date = new Date(),
): PartnerExpiryScanReport {
  const expiringSoon: PartnerExpiryItem[] = [];
  const expired: PartnerExpiryItem[] = [];
  let totalActivePartners = 0;
  let healthyCount = 0;

  for (const p of partners) {
    if (p.isActive === false) continue;
    totalActivePartners++;

    const parsedMs = p.verifiedAt ? Date.parse(p.verifiedAt) : Number.NaN;
    if (!Number.isFinite(parsedMs)) {
      expired.push({
        slug: p.slug,
        name: p.name,
        locality: p.locality,
        pincode: p.pincode,
        region: p.region,
        verifiedAt: p.verifiedAt || '',
        daysSinceVerified: PARTNER_EXPIRY_CUTOFF_DAYS,
        daysUntilExpiry: 0,
        severity: 'expired',
        ...(p.serviceSlug ? { serviceSlug: p.serviceSlug } : {}),
      });
      continue;
    }

    const daysSinceVerified = Math.floor((now.getTime() - parsedMs) / DAY_MS);

    if (daysSinceVerified >= PARTNER_EXPIRY_CUTOFF_DAYS) {
      expired.push({
        slug: p.slug,
        name: p.name,
        locality: p.locality,
        pincode: p.pincode,
        region: p.region,
        verifiedAt: p.verifiedAt,
        daysSinceVerified,
        daysUntilExpiry: 0,
        severity: 'expired',
        ...(p.serviceSlug ? { serviceSlug: p.serviceSlug } : {}),
      });
    } else if (
      daysSinceVerified >= PARTNER_EXPIRY_WARNING_START_DAYS &&
      daysSinceVerified <= PARTNER_EXPIRY_WARNING_END_DAYS
    ) {
      expiringSoon.push({
        slug: p.slug,
        name: p.name,
        locality: p.locality,
        pincode: p.pincode,
        region: p.region,
        verifiedAt: p.verifiedAt,
        daysSinceVerified,
        daysUntilExpiry: Math.max(0, PARTNER_EXPIRY_CUTOFF_DAYS - daysSinceVerified),
        severity: 'warning',
        ...(p.serviceSlug ? { serviceSlug: p.serviceSlug } : {}),
      });
    } else {
      healthyCount++;
    }
  }

  expiringSoon.sort((a, b) => a.daysUntilExpiry - b.daysUntilExpiry || a.name.localeCompare(b.name));
  expired.sort((a, b) => b.daysSinceVerified - a.daysSinceVerified || a.name.localeCompare(b.name));

  return {
    scannedAt: now.toISOString(),
    warningWindowDays: [PARTNER_EXPIRY_WARNING_START_DAYS, PARTNER_EXPIRY_WARNING_END_DAYS],
    cutoffDays: PARTNER_EXPIRY_CUTOFF_DAYS,
    totalActivePartners,
    healthyCount,
    expiringSoon,
    expired,
  };
}

export function getPartnerExpiryReportFilePath(): string {
  return (
    process.env.PARTNER_EXPIRY_REPORT_FILE ||
    path.join(process.env.LEAD_DATA_DIR || path.join(process.cwd(), 'data'), 'partner-expiry-report.json')
  );
}

export function writePartnerExpiryReport(report: PartnerExpiryScanReport): string {
  const outPath = getPartnerExpiryReportFilePath();
  fs.mkdirSync(/*turbopackIgnore: true*/ path.dirname(outPath), { recursive: true });
  fs.writeFileSync(/*turbopackIgnore: true*/ outPath, JSON.stringify(report, null, 2), 'utf8');
  return outPath;
}

export function readPartnerExpiryReport(): PartnerExpiryScanReport | null {
  try {
    const filePath = getPartnerExpiryReportFilePath();
    if (!fs.existsSync(/*turbopackIgnore: true*/ filePath)) return null;
    const raw = fs.readFileSync(/*turbopackIgnore: true*/ filePath, 'utf8');
    return JSON.parse(raw) as PartnerExpiryScanReport;
  } catch {
    return null;
  }
}
