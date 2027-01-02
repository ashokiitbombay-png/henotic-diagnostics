export interface BookingInput {
  name: string;
  phone: string;
  service: string;
  email?: string;
  location?: string;
  date?: string;
  time?: string;
  price?: number;
  collectionType?: string;
  notes?: string;
  source?: string;
}

export interface ValidationResult {
  success: boolean;
  errors?: Record<string, string>;
  data?: BookingInput;
}

/**
 * Normalizes Indian mobile inputs (strips spaces, punctuation, leading +91/91 or 0)
 * into a 10-digit local mobile number when valid.
 */
export function normalizeIndianMobile(raw: string): string {
  if (!raw || typeof raw !== 'string') return '';
  let digits = raw.replace(/\D/g, '');
  if (digits.length > 10 && digits.startsWith('91')) {
    digits = digits.slice(2);
  }
  digits = digits.replace(/^0+(?=\d{10,}$)/, '');
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
    return digits;
  }
  return '';
}

/**
 * Normalizes either:
 *   1. An Indian 10-digit mobile number (returns `9820012345`), OR
 *   2. An international NRI E.164 phone number starting with `+` or `00`
 *      (returns `+<country><digits>`, 8–15 digits total).
 * Invalid Indian `+91`/`0091` inputs are still rejected strictly.
 */
export function normalizePatientPhone(raw: string): string {
  if (!raw || typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  const indian = normalizeIndianMobile(trimmed);
  if (indian) return indian;

  if (/^(?:\+|00)/.test(trimmed)) {
    const compact = trimmed.replace(/[\s().-]+/g, '').replace(/^00/, '+');
    if (compact.startsWith('+91')) {
      return '';
    }
    if (/^\+[1-9]\d{7,14}$/.test(compact)) {
      return compact;
    }
  }
  return '';
}

/**
 * Shared form validation function (browser-safe).
 * Validates booking inputs on both the Client side (forms) and Server side (Actions / API).
 */
export function validateBooking(data: Record<string, unknown>): ValidationResult {
  const errors: Record<string, string> = {};

  const name = typeof data.name === 'string' ? data.name.trim() : '';
  const rawPhone = typeof data.phone === 'string' ? data.phone.trim() : '';
  const normalizedPhone = normalizePatientPhone(rawPhone);
  const service = typeof data.service === 'string' ? data.service.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const location = typeof data.location === 'string' ? data.location.trim() : '';
  const date = typeof data.date === 'string' ? data.date.trim() : '';
  const time = typeof data.time === 'string' ? data.time.trim() : '';
  const collectionType = typeof data.collectionType === 'string' ? data.collectionType.trim() : '';
  const notes = typeof data.notes === 'string' ? data.notes.trim() : '';
  const source = typeof data.source === 'string' ? data.source.trim() : '';
  const price = typeof data.price === 'number' && Number.isFinite(data.price) ? data.price : undefined;

  // 1. Patient Name Validation
  if (!name) {
    errors.name = "Patient name is required.";
  } else if (name.length < 2) {
    errors.name = "Patient name must be at least 2 characters.";
  } else if (name.length > 120) {
    errors.name = "Patient name cannot exceed 120 characters.";
  }

  // 2. Mobile Phone Number Validation
  if (!rawPhone) {
    errors.phone = "Mobile number is required.";
  } else if (!normalizedPhone) {
    errors.phone = "Please enter a valid 10-digit Indian mobile number.";
  }

  // 3. Optional Email Validation
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  // 4. Test Service Selection Validation
  if (!service) {
    errors.service = "Please select a diagnostic test/scan.";
  }

  // 5. Booking Date Validation (timezone-safe IST YYYY-MM-DD comparison)
  if (date) {
    const todayIst = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
    if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      if (date < todayIst) {
        errors.date = "Booking date cannot be in the past.";
      }
    } else {
      const selectedDate = new Date(date);
      const todayMidnight = new Date(`${todayIst}T00:00:00+05:30`);
      if (!Number.isNaN(selectedDate.getTime()) && selectedDate < todayMidnight) {
        errors.date = "Booking date cannot be in the past.";
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      name: name.slice(0, 120),
      phone: normalizedPhone,
      service: service.slice(0, 160),
      email: email ? email.slice(0, 160) : undefined,
      location: location ? location.slice(0, 160) : undefined,
      date: date || undefined,
      time: time || undefined,
      price,
      collectionType: collectionType ? collectionType.slice(0, 120) : undefined,
      notes: notes ? notes.slice(0, 500) : undefined,
      source: source ? source.slice(0, 160) : undefined,
    }
  };
}
