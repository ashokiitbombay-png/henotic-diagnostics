import { z } from 'zod';
import { normalizeIndianMobile, normalizePatientPhone } from '@/lib/validations/bookingSchema';

export { normalizeIndianMobile, normalizePatientPhone };

export const LEAD_WORKFLOW_STATUSES = [
  'new',
  'contacted',
  'confirmed',
  'sample_collected',
  'completed',
  'cancelled',
] as const;

export type LeadWorkflowStatus = (typeof LEAD_WORKFLOW_STATUSES)[number];

export const LEAD_STAFF_ROLES = [
  'admin',
  'front_desk_coordinator',
  'phlebotomy_dispatch',
] as const;

export type LeadStaffRole = (typeof LEAD_STAFF_ROLES)[number];

export const LEAD_WORKFLOW_STATUS_LABELS: Record<LeadWorkflowStatus, string> = {
  new: 'New Request',
  contacted: 'Contacted',
  confirmed: 'Confirmed',
  sample_collected: 'Sample Collected',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

export const ALLOWED_PRESCRIPTION_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
] as const;

export const PRESCRIPTION_EXT_BY_MIME: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'application/pdf': 'pdf',
};

export const MAX_PRESCRIPTION_BYTES = 10 * 1024 * 1024; // 10 MB

export const LEAD_BOOKING_CHANNELS = [
  'patient_booking_form',
  'booking_form',
  'floating_bar',
  'direct_modal',
  'allergy_modal',
  'liquid_biopsy_modal',
  'wes_modal',
  'dexa_modal',
  'nipt_modal',
  'health_checkup_modal',
  'health_packages_modal',
  'ultrasound_modal',
  'diagnostic_silo_modal',
  'doppler_silo_modal',
  'pathology_silo_modal',
  'womens_fertility_modal',
  'ct_silo_modal',
  'pet_ct_silo_modal',
  'mri_silo_modal',
  'interventional_cardiology_modal',
  'breast_imaging_modal',
  'pregnancy_silo_modal',
  'about_form',
  'contact_form',
  'partner_modal',
  'booking_system',
  'cost_estimator',
  'razorpay_checkout',
  'direct_upi_bank',
] as const;

function coerceTrimmedString(val: unknown): string {
  if (typeof val === 'string') return val.trim();
  if (typeof val === 'number' && Number.isFinite(val)) return String(val).trim();
  return '';
}

function coerceOptionalString(val: unknown): string | undefined {
  if (typeof val === 'string') {
    const trimmed = val.trim();
    return trimmed || undefined;
  }
  if (typeof val === 'number' && Number.isFinite(val)) {
    return String(val).trim() || undefined;
  }
  return undefined;
}

function pickNonEmpty(...vals: unknown[]): unknown {
  for (const v of vals) {
    if (typeof v === 'string') {
      if (v.trim().length > 0) return v;
    } else if (v !== null && v !== undefined) {
      return v;
    }
  }
  return undefined;
}

function normalizeCollectionMode(val: unknown): unknown {
  if (typeof val !== 'string') return val;
  const trimmed = val.trim();
  const lower = trimmed.toLowerCase();
  if (lower === 'home') return 'Home Sample Collection';
  if (lower === 'center' || lower === 'centre' || lower === 'walkin' || lower === 'walk-in') {
    return 'Center Visit';
  }
  return trimmed || undefined;
}

export const patientPhoneSchema = z.preprocess(
  coerceTrimmedString,
  z
    .string()
    .min(1, 'Mobile number is required.')
    .transform((val) => normalizePatientPhone(val))
    .refine((phone) => phone.length >= 9, {
      message: 'Please enter a valid 10-digit Indian mobile or international (+country code) number.',
    }),
);

export const indianMobileSchema = patientPhoneSchema;

export const indianPinCodeSchema = z.preprocess(
  coerceOptionalString,
  z
    .string()
    .optional()
    .transform((val) => {
      if (typeof val !== 'string') return undefined;
      const cleaned = val.trim().replace(/\s+/g, '');
      return cleaned || undefined;
    })
    .refine((val) => !val || /^[1-9]\d{5}$/.test(val), {
      message: 'Please enter a valid 6-digit Indian PIN code.',
    }),
);

const optionalTrimmed = (max: number) =>
  z.preprocess(
    coerceOptionalString,
    z
      .string()
      .optional()
      .transform((val) => {
        if (typeof val !== 'string') return undefined;
        const trimmed = val.trim();
        return trimmed ? trimmed.slice(0, max) : undefined;
      }),
  );

export const leadSubmissionSchema = z.object({
  name: z.preprocess(
    coerceTrimmedString,
    z
      .string()
      .min(1, 'Patient name is required.')
      .min(2, 'Patient name must be at least 2 characters.')
      .max(120, 'Patient name cannot exceed 120 characters.'),
  ),
  phone: indianMobileSchema,
  email: z.preprocess(
    coerceOptionalString,
    z
      .string()
      .optional()
      .transform((val) => {
        if (typeof val !== 'string') return undefined;
        const trimmed = val.trim();
        return trimmed ? trimmed.slice(0, 160) : undefined;
      })
      .refine((val) => !val || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
        message: 'Please enter a valid email address.',
      }),
  ),
  service: z.preprocess(
    coerceTrimmedString,
    z
      .string()
      .min(1, 'Please select a diagnostic test or scan.')
      .min(2, 'Please select a diagnostic test or scan.')
      .max(160),
  ),
  serviceSlug: optionalTrimmed(160),
  city: optionalTrimmed(120),
  location: optionalTrimmed(160),
  pincode: indianPinCodeSchema,
  collectionType: optionalTrimmed(120),
  date: z.preprocess(
    coerceOptionalString,
    z
      .string()
      .optional()
      .transform((val) => {
        if (typeof val !== 'string') return undefined;
        const trimmed = val.trim();
        return trimmed ? trimmed.slice(0, 32) : undefined;
      })
      .refine(
        (date) => {
          if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return true;
          const todayIst = new Intl.DateTimeFormat('en-CA', {
            timeZone: 'Asia/Kolkata',
          }).format(new Date());
          return date >= todayIst;
        },
        { message: 'Preferred booking date cannot be in the past.' },
      ),
  ),
  time: optionalTrimmed(60),
  price: z
    .union([z.number(), z.string(), z.null(), z.undefined()])
    .optional()
    .transform((val) => {
      if (val === null || val === undefined || val === '') return undefined;
      const num = typeof val === 'number' ? val : Number(String(val).replace(/[^\d.]/g, ''));
      return Number.isFinite(num) && num >= 0 && num <= 10_000_000 ? Math.round(num) : undefined;
    }),
  age: optionalTrimmed(10),
  gender: optionalTrimmed(20),
  notes: optionalTrimmed(500),
  pageUrl: optionalTrimmed(600),
  sourcePagePath: optionalTrimmed(400),
  source: optionalTrimmed(200),
  consentAccepted: z
    .union([z.boolean(), z.string(), z.null(), z.undefined()])
    .optional()
    .transform((val) => {
      if (val === false || val === 'false' || val === '0') return false;
      return true;
    })
    .refine((val) => val === true, {
      message: 'Patient consent is required to process your diagnostic booking.',
    }),
  consentAcceptedAt: optionalTrimmed(64),
  channel: z.preprocess(
    coerceOptionalString,
    z
      .string()
      .optional()
      .transform((val) => {
        if (typeof val !== 'string') return 'patient_booking_form';
        const trimmed = val.trim();
        return (LEAD_BOOKING_CHANNELS as readonly string[]).includes(trimmed)
          ? trimmed
          : 'patient_booking_form';
      }),
  ),
  utmSource: optionalTrimmed(120),
  utmMedium: optionalTrimmed(120),
  utmCampaign: optionalTrimmed(160),
  utmTerm: optionalTrimmed(160),
  utmContent: optionalTrimmed(160),
  gclid: optionalTrimmed(200),
  fbclid: optionalTrimmed(200),
  referrer: optionalTrimmed(400),
  /** Honeypot anti-spam trap — must remain empty for genuine humans. */
  website: optionalTrimmed(200),
});

export type ValidatedLeadSubmission = z.infer<typeof leadSubmissionSchema>;

export const leadStatusUpdateSchema = z
  .object({
    workflowStatus: z.enum(LEAD_WORKFLOW_STATUSES).optional(),
    assignedTo: optionalTrimmed(120),
    assignedRole: z.enum(LEAD_STAFF_ROLES).optional(),
    internalNotes: optionalTrimmed(1000),
  })
  .refine(
    (obj) =>
      obj.workflowStatus !== undefined ||
      obj.assignedTo !== undefined ||
      obj.assignedRole !== undefined ||
      obj.internalNotes !== undefined,
    { message: 'Provide at least one field to update.' },
  );

export type ValidatedLeadUpdate = z.infer<typeof leadStatusUpdateSchema>;

export interface LeadSubmissionValidationResult {
  success: boolean;
  isHoneypotTriggered: boolean;
  data?: ValidatedLeadSubmission;
  errors?: Record<string, string>;
}

/**
 * Validates an incoming patient booking submission using Zod.
 * Checks the hidden `website` honeypot field before rejecting spam silently.
 */
export function validateLeadSubmission(input: unknown): LeadSubmissionValidationResult {
  const raw = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>;
  const honeypotValue =
    typeof raw.website === 'string'
      ? raw.website.trim()
      : typeof raw.hp === 'string'
        ? raw.hp.trim()
        : '';

  if (honeypotValue.length > 0) {
    return { success: true, isHoneypotTriggered: true };
  }

  const normalizedInput = {
    ...raw,
    name: pickNonEmpty(raw.name, raw.patientName, raw.patient_name, raw.fullName, raw.full_name),
    phone: pickNonEmpty(
      raw.phone,
      raw.mobile,
      raw.phoneNumber,
      raw.phone_number,
      raw.contactNumber,
      raw.contact_number,
    ),
    service: pickNonEmpty(
      raw.service,
      raw.serviceName,
      raw.service_name,
      raw.testName,
      raw.test_name,
      raw.scanName,
      raw.scan_name,
      raw.scan,
      raw.test,
    ),
    serviceSlug: pickNonEmpty(raw.serviceSlug, raw.service_slug),
    date: pickNonEmpty(raw.date, raw.preferredDate, raw.preferred_date),
    time: pickNonEmpty(
      raw.time,
      raw.preferredTime,
      raw.preferred_time,
      raw.preferredSlot,
      raw.preferred_slot,
      raw.slot,
    ),
    collectionType: normalizeCollectionMode(
      pickNonEmpty(
        raw.collectionType,
        raw.collection_type,
        raw.collectionMode,
        raw.collection_mode,
      ),
    ),
    location: pickNonEmpty(raw.location, raw.area, raw.center),
    pincode: pickNonEmpty(raw.pincode, raw.pinCode, raw.pin_code),
    pageUrl: pickNonEmpty(raw.pageUrl, raw.page_url, raw.sourceUrl, raw.source_url),
    sourcePagePath: pickNonEmpty(
      raw.sourcePagePath,
      raw.source_page_path,
      raw.source,
      raw.pageUrl,
      raw.sourceUrl,
      raw.source_url,
    ),
    consentAccepted: raw.consentAccepted ?? raw.consent_accepted,
    consentAcceptedAt: raw.consentAcceptedAt ?? raw.consent_accepted_at,
    utmSource: raw.utmSource ?? raw.utm_source,
    utmMedium: raw.utmMedium ?? raw.utm_medium,
    utmCampaign: raw.utmCampaign ?? raw.utm_campaign,
    utmTerm: raw.utmTerm ?? raw.utm_term,
    utmContent: raw.utmContent ?? raw.utm_content,
  };

  const parsed = leadSubmissionSchema.safeParse(normalizedInput);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || 'form');
      if (!errors[key]) {
        errors[key] = issue.message;
      }
    }
    return { success: false, isHoneypotTriggered: false, errors };
  }

  return {
    success: true,
    isHoneypotTriggered: false,
    data: parsed.data,
  };
}

export interface PrescriptionValidationResult {
  valid: boolean;
  error?: string;
  extension?: string;
}

/**
 * Validates an optional uploaded prescription file for MIME type and byte size.
 */
export function validatePrescriptionFile(file: {
  name?: string;
  type?: string;
  size?: number;
}): PrescriptionValidationResult {
  const mime = (file.type || '').toLowerCase().trim();
  const size = typeof file.size === 'number' ? file.size : 0;

  if (size <= 0) {
    return { valid: false, error: 'Prescription file is empty.' };
  }
  if (size > MAX_PRESCRIPTION_BYTES) {
    return {
      valid: false,
      error: 'Prescription file exceeds the 10 MB maximum size limit.',
    };
  }
  if (!(ALLOWED_PRESCRIPTION_MIME_TYPES as readonly string[]).includes(mime)) {
    return {
      valid: false,
      error: 'Only JPEG, PNG, WEBP images or PDF prescription files are allowed.',
    };
  }

  return {
    valid: true,
    extension: PRESCRIPTION_EXT_BY_MIME[mime] || 'bin',
  };
}
