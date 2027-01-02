/**
 * Zero-Fabrication Partner Audit Export & Verified Bulk-Onboarding CLI.
 *
 * Usage:
 *   npm run partner:export-audit
 *     -> Writes blank-verification CSV templates to `data/partner-onboarding/`:
 *          1. existing-partners-modality-audit.csv   (126 real partners)
 *          2. unmapped-pins-gap-checklist.csv        (107 unmapped PINs)
 *
 *   npm run partner:import-verified -- --import-csv <path> [--dry-run] [--push-payload]
 *     -> Parses & strictly validates edited CSV rows (existing slugs, 6-digit PINs,
 *        valid PartnerServiceCategory tokens, no retired partner tokens, required `verifiedBy`),
 *        merges into `data/verified-partner-coverage.json` (unless `--dry-run`), and
 *        optionally updates Payload CMS `partners` + `partner-services` when `--push-payload`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  type PartnerServiceCategory,
} from '@/config/certified-partners';
import { isRetiredPartnerPath } from '@/lib/compliance/retired-partner-guard';
import {
  VALID_PARTNER_SERVICE_CATEGORIES,
  applyPartnerCoverageOverlay,
  getPartnerCoverageStats,
  getVerifiedPartnerCoverageFilePath,
  listAllConfirmedPincodes,
  listPartners,
  normalizePartnerCategory,
  resetPartnerCoverageOverlay,
  type PartnerCoverageOverlay,
  type PayloadPartnerOverlay,
  type PayloadPartnerServiceOverlay,
  type VerifiedPartnerRecord,
} from '@/lib/pseo/partner-coverage';
import {
  hydratePartnerCoverageFromPayload,
  resolvePayloadBaseUrl,
} from '@/lib/pseo/payload-partners';
import { evaluatePublishedPageQuality } from '@/lib/pseo/quality-gate';
import { listAllPages } from '@/lib/queries/published-pages';

const VALID_PIN_RE = /^\d{6}$/;

export const EXISTING_AUDIT_HEADERS = [
  'slug',
  'name',
  'region',
  'locality',
  'pinCode',
  'currentModalitiesText',
  'currentCategories',
  'additionalConfirmedPincodes',
  'verifiedAdditionalCategories',
  'homePhlebotomyPincodes',
  'verifiedBy',
  'notes',
] as const;

export const UNMAPPED_PIN_HEADERS = [
  'pincode',
  'region',
  'localityCount',
  'failedRoutes',
  'sampleLocalities',
  'assignedPartnerSlug',
  'confirmedScope',
  'verifiedBy',
  'notes',
] as const;

export const MODALITY_GAP_HEADERS = [
  'pincode',
  'region',
  'existingPartnerCount',
  'existingPartnerSlugs',
  'failedRoutes',
  'missingCategories',
  'verifiedAdditionalCategories',
  'verifiedBy',
  'notes',
] as const;

function csvEscape(value: string | number | undefined): string {
  const s = value === undefined ? '' : String(value);
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

/** RFC-4180 CSV parser supporting quoted commas, escaped quotes, and embedded newlines. */
export function parseCsvRecords(input: string): string[][] {
  const text = input.replace(/^\uFEFF/, '');
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r') {
      if (text[i + 1] === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (ch === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows.filter((r) => r.some((cell) => cell.trim() !== ''));
}

function splitListToken(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(/[;|,\s]+/)
    .map((t) => t.trim())
    .filter(Boolean);
}

function normalizeCategoryToken(raw: string): PartnerServiceCategory | null {
  return normalizePartnerCategory(raw);
}

/** Generates the blank-verification audit CSV covering all active real partners. */
export function buildExistingPartnersAuditCsv(
  partners: readonly VerifiedPartnerRecord[] = listPartners(),
): string {
  const lines = [EXISTING_AUDIT_HEADERS.join(',')];
  const sorted = [...partners].sort(
    (a, b) => a.region.localeCompare(b.region) || a.pincode.localeCompare(b.pincode) || a.name.localeCompare(b.name),
  );
  for (const p of sorted) {
    lines.push(
      [
        p.slug,
        p.name,
        p.region,
        p.locality,
        p.pincode,
        p.modalitiesText,
        p.serviceCategories.join('; '),
        '', // additionalConfirmedPincodes (operator-verified only)
        '', // verifiedAdditionalCategories (operator-verified only)
        '', // homePhlebotomyPincodes (service-scoped blood-test only)
        '', // verifiedBy (required when row modified)
        '', // notes
      ]
        .map(csvEscape)
        .join(','),
    );
  }
  return `${lines.join('\n')}\n`;
}

export interface UnmappedPinChecklistRow {
  pincode: string;
  region: string;
  localityCount: number;
  failedRoutes: number;
  sampleLocalities: string[];
}

/** Generates the blank-verification unmapped-PIN checklist CSV sorted by `failedRoutes` descending. */
export function buildUnmappedPinsGapCsv(rows: readonly UnmappedPinChecklistRow[]): string {
  const lines = [UNMAPPED_PIN_HEADERS.join(',')];
  const sorted = [...rows].sort((a, b) => b.failedRoutes - a.failedRoutes || a.pincode.localeCompare(b.pincode));
  for (const r of sorted) {
    lines.push(
      [
        r.pincode,
        r.region,
        r.localityCount,
        r.failedRoutes,
        r.sampleLocalities.join('; '),
        '', // assignedPartnerSlug (operator-verified only)
        '', // confirmedScope (e.g., home_phlebotomy, blood-test, mri-scan, partner-wide)
        '', // verifiedBy (required when row modified)
        '', // notes
      ]
        .map(csvEscape)
        .join(','),
    );
  }
  return `${lines.join('\n')}\n`;
}

export interface ModalityGapChecklistRow {
  pincode: string;
  region: string;
  existingPartnerCount: number;
  existingPartnerSlugs: string[];
  failedRoutes: number;
  missingCategories: string[];
}

/** Generates the blank-verification modality-gap checklist CSV for covered PINs sorted by `failedRoutes` descending. */
export function buildModalityGapPinsCsv(rows: readonly ModalityGapChecklistRow[]): string {
  const lines = [MODALITY_GAP_HEADERS.join(',')];
  const sorted = [...rows].sort((a, b) => b.failedRoutes - a.failedRoutes || a.pincode.localeCompare(b.pincode));
  for (const r of sorted) {
    lines.push(
      [
        r.pincode,
        r.region,
        r.existingPartnerCount,
        r.existingPartnerSlugs.join('; '),
        r.failedRoutes,
        r.missingCategories.join('; '),
        '', // verifiedAdditionalCategories (operator-verified only)
        '', // verifiedBy (required when row modified)
        '', // notes
      ]
        .map(csvEscape)
        .join(','),
    );
  }
  return `${lines.join('\n')}\n`;
}

/**
 * Pure helper building an audited verification-renewal overlay that ONLY updates
 * `verifiedAt` for the specified active partner slugs while preserving existing
 * confirmed PINs and service categories unchanged.
 */
export function buildVerificationRenewalOverlay(
  targetSlugs: readonly string[],
  existingOverlay: PartnerCoverageOverlay | null = null,
  nowIso: string = new Date().toISOString(),
): PartnerCoverageOverlay {
  const partnerMap = new Map<string, PayloadPartnerOverlay>();
  for (const p of existingOverlay?.partners ?? []) {
    partnerMap.set(p.slug.toLowerCase(), {
      ...p,
      confirmedServiceablePincodes: [...(p.confirmedServiceablePincodes ?? [])],
      serviceCategories: [...(p.serviceCategories ?? [])],
    });
  }

  for (const rawSlug of targetSlugs) {
    const slug = rawSlug.trim().toLowerCase();
    if (!slug || isRetiredPartnerPath(slug)) continue;
    const prev = partnerMap.get(slug);
    if (prev) {
      prev.verifiedAt = nowIso;
      prev.isActive = true;
      partnerMap.set(slug, prev);
    } else {
      partnerMap.set(slug, {
        slug,
        verifiedAt: nowIso,
        isActive: true,
      });
    }
  }

  return {
    source: existingOverlay?.source || 'verified-renewal',
    generatedAt: nowIso,
    partners: [...partnerMap.values()],
    partnerServices: (existingOverlay?.partnerServices ?? []).map((ps) => ({
      ...ps,
      confirmedServiceablePincodes: [...ps.confirmedServiceablePincodes],
    })),
  };
}

export interface ValidatedAuditChange {
  lineNumber: number;
  kind: 'existing-audit' | 'unmapped-pin';
  partnerSlug: string;
  additionalConfirmedPincodes: string[];
  verifiedAdditionalCategories: PartnerServiceCategory[];
  homePhlebotomyPincodes: string[];
  serviceScopedCategories: Array<{ category: PartnerServiceCategory; pincodes: string[] }>;
  verifiedBy: string;
  notes: string;
}

export interface CsvValidationResult {
  schema: 'existing-audit' | 'unmapped-pin';
  totalDataRows: number;
  skippedUnfilledRows: number;
  validChanges: ValidatedAuditChange[];
  errors: Array<{ lineNumber: number; message: string }>;
}

function rowToObject(headers: string[], values: string[]): Record<string, string> {
  const obj: Record<string, string> = {};
  headers.forEach((h, idx) => {
    obj[h.trim()] = (values[idx] ?? '').trim();
  });
  return obj;
}

/**
 * Strictly validates an operator-edited audit or unmapped-PIN CSV.
 * Blank/unfilled rows are skipped cleanly; any modified row is audited for
 * real partner slug, 6-digit PINs, valid categories, non-retired tokens, and `verifiedBy`.
 */
export function validateVerifiedAuditCsvRows(
  csvText: string,
  knownPartners: readonly VerifiedPartnerRecord[] = listPartners(),
): CsvValidationResult {
  const records = parseCsvRecords(csvText);
  if (records.length === 0) {
    return {
      schema: 'existing-audit',
      totalDataRows: 0,
      skippedUnfilledRows: 0,
      validChanges: [],
      errors: [{ lineNumber: 1, message: 'CSV file is empty.' }],
    };
  }

  const headers = records[0].map((h) => h.trim());
  const headerSet = new Set(headers);
  const schema: 'existing-audit' | 'unmapped-pin' =
    headerSet.has('assignedPartnerSlug') && headerSet.has('pincode')
      ? 'unmapped-pin'
      : 'existing-audit';

  const partnerMap = new Map<string, VerifiedPartnerRecord>();
  for (const p of knownPartners) partnerMap.set(p.slug.toLowerCase(), p);

  const validChanges: ValidatedAuditChange[] = [];
  const errors: Array<{ lineNumber: number; message: string }> = [];
  let skippedUnfilledRows = 0;

  for (let i = 1; i < records.length; i++) {
    const lineNumber = i + 1;
    const row = rowToObject(headers, records[i]);

    if (schema === 'existing-audit') {
      const addPinsRaw = row.additionalConfirmedPincodes || '';
      const addCatsRaw = row.verifiedAdditionalCategories || '';
      const phlebPinsRaw = row.homePhlebotomyPincodes || '';
      const verifiedBy = (row.verifiedBy || '').trim();
      const notes = (row.notes || '').trim();

      if (!addPinsRaw && !addCatsRaw && !phlebPinsRaw) {
        skippedUnfilledRows++;
        continue;
      }

      const slug = (row.slug || '').trim().toLowerCase();
      if (!slug) {
        errors.push({ lineNumber, message: 'Missing partner slug.' });
        continue;
      }
      if (isRetiredPartnerPath(slug)) {
        errors.push({ lineNumber, message: `Retired partner token rejected: "${slug}".` });
        continue;
      }
      if (!partnerMap.has(slug)) {
        errors.push({ lineNumber, message: `Unknown partner slug: "${slug}".` });
        continue;
      }
      if (!verifiedBy) {
        errors.push({ lineNumber, message: `Missing verifiedBy sign-off for partner "${slug}".` });
        continue;
      }

      const addPins = splitListToken(addPinsRaw);
      const badAddPin = addPins.find((p) => !VALID_PIN_RE.test(p));
      if (badAddPin) {
        errors.push({
          lineNumber,
          message: `Invalid 6-digit PIN in additionalConfirmedPincodes: "${badAddPin}".`,
        });
        continue;
      }

      const phlebPins = splitListToken(phlebPinsRaw);
      const badPhlebPin = phlebPins.find((p) => !VALID_PIN_RE.test(p));
      if (badPhlebPin) {
        errors.push({
          lineNumber,
          message: `Invalid 6-digit PIN in homePhlebotomyPincodes: "${badPhlebPin}".`,
        });
        continue;
      }

      const catTokens = splitListToken(addCatsRaw);
      const resolvedCats: PartnerServiceCategory[] = [];
      let badCat: string | null = null;
      for (const t of catTokens) {
        const c = normalizeCategoryToken(t);
        if (!c) {
          badCat = t;
          break;
        }
        if (!resolvedCats.includes(c)) resolvedCats.push(c);
      }
      if (badCat) {
        errors.push({
          lineNumber,
          message: `Unknown service category "${badCat}". Valid values: ${VALID_PARTNER_SERVICE_CATEGORIES.join(', ')}.`,
        });
        continue;
      }

      validChanges.push({
        lineNumber,
        kind: 'existing-audit',
        partnerSlug: slug,
        additionalConfirmedPincodes: [...new Set(addPins)],
        verifiedAdditionalCategories: resolvedCats,
        homePhlebotomyPincodes: [...new Set(phlebPins)],
        serviceScopedCategories:
          phlebPins.length > 0 ? [{ category: 'blood-test', pincodes: [...new Set(phlebPins)] }] : [],
        verifiedBy,
        notes,
      });
    } else {
      // unmapped-pin schema
      const assignedSlug = (row.assignedPartnerSlug || '').trim().toLowerCase();
      const scopeRaw = (row.confirmedScope || '').trim();
      const verifiedBy = (row.verifiedBy || '').trim();
      const notes = (row.notes || '').trim();
      const pin = (row.pincode || '').trim();

      if (!assignedSlug && !scopeRaw) {
        skippedUnfilledRows++;
        continue;
      }

      if (!VALID_PIN_RE.test(pin)) {
        errors.push({ lineNumber, message: `Invalid 6-digit pincode: "${pin}".` });
        continue;
      }
      if (!assignedSlug) {
        errors.push({ lineNumber, message: `Missing assignedPartnerSlug for PIN ${pin}.` });
        continue;
      }
      if (isRetiredPartnerPath(assignedSlug)) {
        errors.push({ lineNumber, message: `Retired partner token rejected: "${assignedSlug}".` });
        continue;
      }
      if (!partnerMap.has(assignedSlug)) {
        errors.push({ lineNumber, message: `Unknown assignedPartnerSlug: "${assignedSlug}".` });
        continue;
      }
      if (!verifiedBy) {
        errors.push({ lineNumber, message: `Missing verifiedBy sign-off for PIN ${pin}.` });
        continue;
      }

      const scopeTokens = splitListToken(scopeRaw || 'home_phlebotomy');
      const isPartnerWide = scopeTokens.some((t) => t.toLowerCase() === 'partner-wide' || t.toLowerCase() === 'all');

      if (isPartnerWide) {
        validChanges.push({
          lineNumber,
          kind: 'unmapped-pin',
          partnerSlug: assignedSlug,
          additionalConfirmedPincodes: [pin],
          verifiedAdditionalCategories: [],
          homePhlebotomyPincodes: [],
          serviceScopedCategories: [],
          verifiedBy,
          notes,
        });
      } else {
        const scopedCats: PartnerServiceCategory[] = [];
        let badCat: string | null = null;
        for (const t of scopeTokens) {
          const c = normalizeCategoryToken(t);
          if (!c) {
            badCat = t;
            break;
          }
          if (!scopedCats.includes(c)) scopedCats.push(c);
        }
        if (badCat || scopedCats.length === 0) {
          errors.push({
            lineNumber,
            message: `Invalid confirmedScope "${scopeRaw}" for PIN ${pin}. Use "partner-wide", "home_phlebotomy", or valid categories.`,
          });
          continue;
        }
        validChanges.push({
          lineNumber,
          kind: 'unmapped-pin',
          partnerSlug: assignedSlug,
          additionalConfirmedPincodes: [],
          verifiedAdditionalCategories: [],
          homePhlebotomyPincodes: scopedCats.includes('blood-test') ? [pin] : [],
          serviceScopedCategories: scopedCats.map((category) => ({ category, pincodes: [pin] })),
          verifiedBy,
          notes,
        });
      }
    }
  }

  return {
    schema,
    totalDataRows: Math.max(0, records.length - 1),
    skippedUnfilledRows,
    validChanges,
    errors,
  };
}

/** Converts validated CSV changes into a merged `PartnerCoverageOverlay`. */
export function buildOverlayFromValidatedRows(
  changes: readonly ValidatedAuditChange[],
  existingOverlay: PartnerCoverageOverlay | null = null,
  nowIso: string = new Date().toISOString(),
): PartnerCoverageOverlay {
  const partnerMap = new Map<string, PayloadPartnerOverlay>();
  for (const p of existingOverlay?.partners ?? []) {
    partnerMap.set(p.slug.toLowerCase(), {
      ...p,
      confirmedServiceablePincodes: [...(p.confirmedServiceablePincodes ?? [])],
      serviceCategories: [...(p.serviceCategories ?? [])],
    });
  }

  const serviceMap = new Map<string, PayloadPartnerServiceOverlay>();
  for (const ps of existingOverlay?.partnerServices ?? []) {
    const key = `${String(ps.partnerSlug || '').toLowerCase()}::${String(ps.categorySlug || ps.serviceSlug || '').toLowerCase()}`;
    serviceMap.set(key, {
      ...ps,
      confirmedServiceablePincodes: [...ps.confirmedServiceablePincodes],
    });
  }

  for (const ch of changes) {
    const slug = ch.partnerSlug.toLowerCase();
    if (ch.additionalConfirmedPincodes.length > 0 || ch.verifiedAdditionalCategories.length > 0) {
      const prev = partnerMap.get(slug) ?? {
        slug,
        confirmedServiceablePincodes: [],
        serviceCategories: [],
      };
      prev.confirmedServiceablePincodes = [
        ...new Set([...(prev.confirmedServiceablePincodes ?? []), ...ch.additionalConfirmedPincodes]),
      ];
      prev.serviceCategories = [
        ...new Set([...(prev.serviceCategories ?? []), ...ch.verifiedAdditionalCategories]),
      ];
      prev.verifiedAt = nowIso;
      prev.isActive = true;
      partnerMap.set(slug, prev);
    }

    for (const sc of ch.serviceScopedCategories) {
      const key = `${slug}::${sc.category}`;
      const prev = serviceMap.get(key) ?? {
        partnerSlug: slug,
        categorySlug: sc.category,
        serviceSlug: sc.category,
        confirmedServiceablePincodes: [],
        verifiedAt: nowIso,
        isActive: true,
      };
      prev.confirmedServiceablePincodes = [
        ...new Set([...prev.confirmedServiceablePincodes, ...sc.pincodes]),
      ];
      prev.verifiedAt = nowIso;
      prev.isActive = true;
      serviceMap.set(key, prev);
    }
  }

  return {
    source: 'verified-csv',
    generatedAt: nowIso,
    partners: [...partnerMap.values()],
    partnerServices: [...serviceMap.values()],
  };
}

function collectUnmappedPinRows(): UnmappedPinChecklistRow[] {
  const pages = listAllPages();
  const partnerPins = listAllConfirmedPincodes();
  const map = new Map<
    string,
    { pincode: string; region: string; localities: Set<string>; failedRoutes: number }
  >();

  for (const rec of pages) {
    const v = evaluatePublishedPageQuality(rec);
    if (v.pass || !v.failedRules.includes('active-partner') || !rec.pincode) continue;
    const pins = rec.pincode.match(/\b\d{6}\b/g) ?? [];
    if (pins.length === 0 || pins.some((pin) => partnerPins.has(pin))) continue;
    const primaryPin = pins[0];
    if (!primaryPin) continue;
    const entry = map.get(primaryPin) ?? {
      pincode: primaryPin,
      region: rec.region || 'unknown',
      localities: new Set<string>(),
      failedRoutes: 0,
    };
    if (rec.location) entry.localities.add(rec.location);
    entry.failedRoutes++;
    map.set(primaryPin, entry);
  }

  return [...map.values()].map((e) => ({
    pincode: e.pincode,
    region: e.region,
    localityCount: e.localities.size,
    failedRoutes: e.failedRoutes,
    sampleLocalities: [...e.localities].sort().slice(0, 8),
  }));
}

function collectModalityGapPinRows(): ModalityGapChecklistRow[] {
  const pages = listAllPages();
  const partners = listPartners().filter((p) => p.isActive);
  const partnerPins = listAllConfirmedPincodes();
  const partnersByPin = new Map<string, string[]>();
  for (const p of partners) {
    const pins = new Set([p.pincode, ...p.confirmedServiceablePincodes]);
    for (const pin of pins) {
      if (!VALID_PIN_RE.test(pin)) continue;
      const list = partnersByPin.get(pin) ?? [];
      if (!list.includes(p.slug)) list.push(p.slug);
      partnersByPin.set(pin, list);
    }
  }

  const map = new Map<
    string,
    { pincode: string; region: string; missingCategories: Set<string>; failedRoutes: number }
  >();

  for (const rec of pages) {
    const v = evaluatePublishedPageQuality(rec);
    if (v.pass || !v.failedRules.includes('active-partner') || !rec.pincode) continue;
    const pins = rec.pincode.match(/\b\d{6}\b/g) ?? [];
    if (pins.length === 0 || !pins.some((pin) => partnerPins.has(pin))) continue;
    const primaryPin = pins.find((pin) => partnerPins.has(pin)) ?? pins[0];
    if (!primaryPin) continue;
    const entry = map.get(primaryPin) ?? {
      pincode: primaryPin,
      region: rec.region || 'unknown',
      missingCategories: new Set<string>(),
      failedRoutes: 0,
    };
    entry.missingCategories.add(rec.category);
    entry.failedRoutes++;
    map.set(primaryPin, entry);
  }

  return [...map.values()].map((e) => {
    const slugs = (partnersByPin.get(e.pincode) ?? []).sort();
    return {
      pincode: e.pincode,
      region: e.region,
      existingPartnerCount: slugs.length,
      existingPartnerSlugs: slugs,
      failedRoutes: e.failedRoutes,
      missingCategories: [...e.missingCategories].sort(),
    };
  });
}

async function resolvePayloadAuthHeader(): Promise<string | null> {
  const apiKey = (process.env.PAYLOAD_API_KEY || '').trim();
  if (apiKey) return `Bearer ${apiKey}`;

  const baseUrl = resolvePayloadBaseUrl();
  const email = (process.env.PAYLOAD_ADMIN_EMAIL || '').trim();
  const password = (process.env.PAYLOAD_ADMIN_PASSWORD || '').trim();
  if (!baseUrl || !email || !password) return null;

  const loginRes = await fetch(`${baseUrl}/api/users/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
    signal: AbortSignal.timeout(8000),
  });
  if (!loginRes.ok) {
    throw new Error(`Payload admin login failed: ${loginRes.status} ${loginRes.statusText}`);
  }
  const data = (await loginRes.json()) as { token?: string };
  return data.token ? `JWT ${data.token}` : null;
}

async function pushOverlayToPayload(overlay: PartnerCoverageOverlay): Promise<void> {
  const baseUrl = resolvePayloadBaseUrl();
  if (!baseUrl) {
    throw new Error('PAYLOAD_INTERNAL_URL / PAYLOAD_CMS_URL must be set when using --push-payload.');
  }
  const authHeader = await resolvePayloadAuthHeader();
  if (!authHeader) {
    throw new Error(
      'Set PAYLOAD_API_KEY or PAYLOAD_ADMIN_EMAIL + PAYLOAD_ADMIN_PASSWORD when using --push-payload.',
    );
  }

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    Authorization: authHeader,
  };

  for (const p of overlay.partners ?? []) {
    const findRes = await fetch(
      `${baseUrl}/api/partners?where[slug][equals]=${encodeURIComponent(p.slug)}&limit=1&depth=0`,
      { headers, signal: AbortSignal.timeout(8000) },
    );
    if (!findRes.ok) throw new Error(`Lookup partner ${p.slug} failed: ${findRes.status}`);
    const found = (await findRes.json()) as { docs?: Array<Record<string, unknown>> };
    const doc = found.docs?.[0];
    if (!doc || doc.id === undefined) {
      throw new Error(`Partner slug "${p.slug}" not found in Payload CMS.`);
    }

    const existingPins = ((doc.confirmedServiceablePincodes as Array<{ pincode?: string }>) ?? [])
      .map((r) => String(r?.pincode || '').trim())
      .filter((pin) => VALID_PIN_RE.test(pin));
    const mergedPins = [...new Set([...existingPins, ...(p.confirmedServiceablePincodes ?? [])])];

    const existingCats = ((doc.serviceCategories as Array<{ category?: string }>) ?? [])
      .map((r) => String(r?.category || '').trim())
      .filter(Boolean);
    const mergedCats = [...new Set([...existingCats, ...(p.serviceCategories ?? [])])];

    const patchRes = await fetch(`${baseUrl}/api/partners/${doc.id}`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify({
        confirmedServiceablePincodes: mergedPins.map((pincode) => ({ pincode })),
        serviceCategories: mergedCats.map((category) => ({ category })),
        verifiedAt: p.verifiedAt || new Date().toISOString(),
        isActive: true,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!patchRes.ok) {
      throw new Error(`PATCH /api/partners/${doc.id} (${p.slug}) failed: ${patchRes.status}`);
    }
  }

  for (const ps of overlay.partnerServices ?? []) {
    const slug = String(ps.partnerSlug || '').trim().toLowerCase();
    const cat = String(ps.categorySlug || ps.serviceSlug || '').trim().toLowerCase();
    if (!slug || !cat) continue;

    const pRes = await fetch(
      `${baseUrl}/api/partners?where[slug][equals]=${encodeURIComponent(slug)}&limit=1&depth=0`,
      { headers, signal: AbortSignal.timeout(8000) },
    );
    const pJson = (await pRes.json()) as { docs?: Array<{ id?: string | number }> };
    const partnerId = pJson.docs?.[0]?.id;
    if (partnerId === undefined) {
      throw new Error(`Partner slug "${slug}" not found in Payload CMS for partner-service ${cat}.`);
    }

    const psRes = await fetch(
      `${baseUrl}/api/partner-services?where[partner][equals]=${encodeURIComponent(String(partnerId))}&where[categorySlug][equals]=${encodeURIComponent(cat)}&limit=1&depth=0`,
      { headers, signal: AbortSignal.timeout(8000) },
    );
    const psJson = (await psRes.json()) as { docs?: Array<Record<string, unknown>> };
    const existing = psJson.docs?.[0];

    if (existing && existing.id !== undefined) {
      const prevPins = ((existing.confirmedServiceablePincodes as Array<{ pincode?: string }>) ?? [])
        .map((r) => String(r?.pincode || '').trim())
        .filter((pin) => VALID_PIN_RE.test(pin));
      const mergedPins = [...new Set([...prevPins, ...ps.confirmedServiceablePincodes])];
      const patchRes = await fetch(`${baseUrl}/api/partner-services/${existing.id}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({
          confirmedServiceablePincodes: mergedPins.map((pincode) => ({ pincode })),
          verifiedAt: ps.verifiedAt || new Date().toISOString(),
          isActive: true,
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!patchRes.ok) {
        throw new Error(`PATCH /api/partner-services/${existing.id} failed: ${patchRes.status}`);
      }
    } else {
      const createRes = await fetch(`${baseUrl}/api/partner-services`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          partner: partnerId,
          categorySlug: cat,
          serviceSlug: ps.serviceSlug || cat,
          serviceTitle: `Verified ${cat} Coverage`,
          priceInr: 1,
          turnaroundTimeText: 'Same Day / Next Day',
          confirmedServiceablePincodes: ps.confirmedServiceablePincodes.map((pincode) => ({ pincode })),
          verifiedAt: ps.verifiedAt || new Date().toISOString(),
          isActive: true,
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!createRes.ok) {
        throw new Error(`POST /api/partner-services (${slug}/${cat}) failed: ${createRes.status}`);
      }
    }
  }
}

async function runCli(): Promise<void> {
  const args = process.argv.slice(2);
  const exportAudit = args.includes('--export-audit');
  const dryRun = args.includes('--dry-run');
  const pushPayload = args.includes('--push-payload');
  const importIdx = args.indexOf('--import-csv');
  const importPath = importIdx >= 0 ? args[importIdx + 1] : undefined;

  if (exportAudit) {
    const hydration = await hydratePartnerCoverageFromPayload({ source: 'auto' });
    const outDir = path.join(process.env.LEAD_DATA_DIR || path.join(process.cwd(), 'data'), 'partner-onboarding');
    fs.mkdirSync(/*turbopackIgnore: true*/ outDir, { recursive: true });

    const partners = listPartners();
    const partnersCsvPath = path.join(outDir, 'existing-partners-modality-audit.csv');
    fs.writeFileSync(/*turbopackIgnore: true*/ partnersCsvPath, buildExistingPartnersAuditCsv(partners), 'utf8');

    const unmappedRows = collectUnmappedPinRows();
    const unmappedCsvPath = path.join(outDir, 'unmapped-pins-gap-checklist.csv');
    fs.writeFileSync(/*turbopackIgnore: true*/ unmappedCsvPath, buildUnmappedPinsGapCsv(unmappedRows), 'utf8');

    const modalityGapRows = collectModalityGapPinRows();
    const modalityGapCsvPath = path.join(outDir, 'covered-pins-modality-gaps.csv');
    fs.writeFileSync(/*turbopackIgnore: true*/ modalityGapCsvPath, buildModalityGapPinsCsv(modalityGapRows), 'utf8');

    console.log(
      JSON.stringify(
        {
          action: 'export-audit',
          coverageSource: hydration.source,
          existingPartnersCsv: partnersCsvPath,
          existingPartnersCount: partners.length,
          unmappedPinsCsv: unmappedCsvPath,
          unmappedPinsCount: unmappedRows.length,
          modalityGapPinsCsv: modalityGapCsvPath,
          modalityGapPinsCount: modalityGapRows.length,
        },
        null,
        2,
      ),
    );
    return;
  }

  if (args.includes('--renew-verified')) {
    const apply = args.includes('--apply');
    const allActive = args.includes('--all-active');
    const verifiedByIdx = args.indexOf('--verified-by');
    const verifiedBy = verifiedByIdx >= 0 ? (args[verifiedByIdx + 1] || '').trim() : '';
    const slugsIdx = args.indexOf('--slugs');
    const rawSlugs = slugsIdx >= 0 ? (args[slugsIdx + 1] || '').trim() : '';

    if (!verifiedBy) {
      throw new Error('--renew-verified requires --verified-by "<Name>" for audit compliance.');
    }
    if (!allActive && !rawSlugs) {
      throw new Error('--renew-verified requires either --all-active or --slugs <slug1,slug2>.');
    }

    await hydratePartnerCoverageFromPayload({ source: 'auto' });
    const activePartners = listPartners().filter((p) => p.isActive);
    const activeSlugSet = new Set(activePartners.map((p) => p.slug.toLowerCase()));
    const targetSlugs = allActive
      ? activePartners.map((p) => p.slug)
      : [...new Set(rawSlugs.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean))];

    const invalidSlugs = targetSlugs.filter((s) => isRetiredPartnerPath(s) || !activeSlugSet.has(s));
    if (invalidSlugs.length > 0) {
      throw new Error(`Invalid or retired partner slug(s) for renewal: ${invalidSlugs.join(', ')}`);
    }

    const snapshotPath = getVerifiedPartnerCoverageFilePath();
    let existingOverlay: PartnerCoverageOverlay | null = null;
    if (fs.existsSync(/*turbopackIgnore: true*/ snapshotPath)) {
      try {
        existingOverlay = JSON.parse(fs.readFileSync(/*turbopackIgnore: true*/ snapshotPath, 'utf8')) as PartnerCoverageOverlay;
      } catch {
        existingOverlay = null;
      }
    }

    const nowIso = new Date().toISOString();
    const nextOverlay = buildVerificationRenewalOverlay(targetSlugs, existingOverlay, nowIso);
    console.log(
      JSON.stringify(
        {
          action: 'renew-verified',
          dryRun: !apply,
          pushPayload,
          verifiedBy,
          verifiedAt: nowIso,
          renewedCount: targetSlugs.length,
          sampleSlugs: targetSlugs.slice(0, 10),
        },
        null,
        2,
      ),
    );

    if (!apply) {
      console.log('[partner-coverage-cli] Dry run complete — pass --apply to persist renewal.');
      return;
    }

    fs.mkdirSync(/*turbopackIgnore: true*/ path.dirname(snapshotPath), { recursive: true });
    fs.writeFileSync(/*turbopackIgnore: true*/ snapshotPath, JSON.stringify(nextOverlay, null, 2), 'utf8');
    console.log(`[partner-coverage-cli] Wrote renewed verification snapshot: ${snapshotPath}`);

    if (pushPayload) {
      await pushOverlayToPayload(nextOverlay);
      console.log('[partner-coverage-cli] Synced renewed verification timestamps to Payload CMS.');
    }
    return;
  }

  if (importPath) {
    const absPath = path.resolve(importPath);
    if (!fs.existsSync(/*turbopackIgnore: true*/ absPath)) {
      throw new Error(`CSV file not found: ${absPath}`);
    }

    await hydratePartnerCoverageFromPayload({ source: 'auto' });
    const csvText = fs.readFileSync(/*turbopackIgnore: true*/ absPath, 'utf8');
    const validation = validateVerifiedAuditCsvRows(csvText, listPartners());

    if (validation.errors.length > 0) {
      console.error(JSON.stringify({ action: 'import-csv', status: 'validation-failed', errors: validation.errors }, null, 2));
      process.exitCode = 1;
      return;
    }

    const pages = listAllPages();
    const beforePassed = pages.filter((r) => evaluatePublishedPageQuality(r).pass).length;

    const snapshotPath = getVerifiedPartnerCoverageFilePath();
    let existingOverlay: PartnerCoverageOverlay | null = null;
    if (fs.existsSync(/*turbopackIgnore: true*/ snapshotPath)) {
      try {
        existingOverlay = JSON.parse(fs.readFileSync(/*turbopackIgnore: true*/ snapshotPath, 'utf8')) as PartnerCoverageOverlay;
      } catch {
        existingOverlay = null;
      }
    }

    const nextOverlay = buildOverlayFromValidatedRows(validation.validChanges, existingOverlay);
    applyPartnerCoverageOverlay(nextOverlay);
    const afterPassed = pages.filter((r) => evaluatePublishedPageQuality(r).pass).length;
    const stats = getPartnerCoverageStats();

    console.log(
      JSON.stringify(
        {
          action: 'import-csv',
          schema: validation.schema,
          dryRun,
          pushPayload,
          totalDataRows: validation.totalDataRows,
          skippedUnfilledRows: validation.skippedUnfilledRows,
          appliedChanges: validation.validChanges.length,
          beforePassed,
          afterPassed,
          passDelta: afterPassed - beforePassed,
          stats,
        },
        null,
        2,
      ),
    );

    if (dryRun) {
      resetPartnerCoverageOverlay();
      return;
    }

    if (validation.validChanges.length > 0) {
      fs.mkdirSync(/*turbopackIgnore: true*/ path.dirname(snapshotPath), { recursive: true });
      fs.writeFileSync(/*turbopackIgnore: true*/ snapshotPath, JSON.stringify(nextOverlay, null, 2), 'utf8');
      console.log(`[partner-coverage-cli] Wrote verified snapshot: ${snapshotPath}`);

      if (pushPayload) {
        await pushOverlayToPayload(nextOverlay);
        console.log('[partner-coverage-cli] Synced verified coverage to Payload CMS.');
      }
    }
    return;
  }

  console.error(
    'Usage: tsx src/workers/partner-coverage-cli.ts --export-audit | --import-csv <path> [--dry-run] [--push-payload] | --renew-verified --verified-by "<Name>" (--all-active | --slugs <a,b>) [--apply] [--push-payload]',
  );
  process.exitCode = 1;
}

const isCliEntry =
  typeof process.argv[1] === 'string' &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isCliEntry) {
  runCli().catch((err) => {
    console.error('[partner-coverage-cli] Fatal error:', err);
    process.exit(1);
  });
}
