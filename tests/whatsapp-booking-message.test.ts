import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  DEFAULT_HENOTIC_WHATSAPP_NUMBER,
  WHATSAPP_DIVIDER,
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
  formatWhatsAppPrice,
} from '@/lib/whatsapp/booking-message';

const ROOT = process.cwd();

const UNIFIED_BOOKING_FILES = [
  'src/components/health-checkup/BookingModal.tsx',
  'src/components/health-packages/BookingModal.tsx',
  'src/components/nipt-test/NiptBookingModal.tsx',
  'src/components/allergy-test/AllergyBookingModal.tsx',
  'src/components/dexa-scan/DexaBookingModal.tsx',
  'src/components/liquid-biopsy/LiquidBiopsyBookingModal.tsx',
  'src/components/wes-test/WesBookingModal.tsx',
  'src/components/mri-services/MriInteractiveSuite.tsx',
  'src/components/ct-scans/CtInteractiveSuite.tsx',
  'src/components/ultrasound-scan/UltrasoundBookingModal.tsx',
  'src/components/pregnancy-scan/PregnancyInteractiveSuite.tsx',
  'src/components/doppler-scan/DopplerBookingModal.tsx',
  'src/components/diagnostic-center/DiagnosticBookingModal.tsx',
  'src/components/pathology-test/PathologyBookingModal.tsx',
  'src/components/breast-imaging/BreastBookingModal.tsx',
  'src/components/womens-fertility/FertilityBookingModal.tsx',
  'src/components/forms/BookingForm.tsx',
  'src/components/features/MultiStepBookingModal.tsx',
  'src/components/public/PatientBookingForm.tsx',
  'src/app/about-us/AboutBookingForm.tsx',
  'src/app/contact/ContactBookingForm.tsx',
  'src/components/pricing/DiagnosticCostEstimator.tsx',
  'src/components/blocks/CityPartnerDirectory.tsx',
  'src/components/blocks/PartnerCentersGrid.tsx',
];

describe('Unified WhatsApp booking message formatter', () => {
  it('renders the 3-section Health Checkup format with 18-char dividers and zero variation selectors', () => {
    const msg = buildWhatsAppBookingMessage({
      title: 'NEW HEALTH CHECKUP BOOKING REQUEST',
      serviceDetails: [
        { icon: '🔎', label: 'Enquiry Page', value: 'Full Body Checkup' },
        { icon: '📦', label: 'Package', value: 'Wellness - 1.6 (100 Tests)' },
        { icon: '💰', label: 'Special Package Price', value: formatWhatsAppPrice(3800, 8750) },
        { icon: '⏳', label: 'Optional Blank', value: '   ' },
        { icon: '📋', label: 'Optional Null', value: null },
      ],
      patientDetails: [
        { icon: '👤', label: 'Patient Name', value: 'Rahul Sharma' },
        { icon: '📞', label: 'Phone Number', value: '9876543210' },
        { icon: '📅', label: 'Preferred Date', value: '2026-12-27' },
        { icon: '⏰', label: 'Preferred Time', value: '10:00 AM' },
        { icon: '🏠', label: 'Sample Collection', value: '24/7 Home Sample Pickup' },
        { icon: '📍', label: 'Address', value: 'Hinjewadi, Pune' },
      ],
      portalName: 'Portal',
    });

    const lines = msg.split('\n');
    expect(WHATSAPP_DIVIDER).toHaveLength(18);
    expect(lines[0]).toBe('*NEW HEALTH CHECKUP BOOKING REQUEST*');
    expect(lines.filter((l) => l === WHATSAPP_DIVIDER)).toHaveLength(3);
    expect(msg).toContain('🔎 *Enquiry Page:* Full Body Checkup');
    expect(msg).toContain('💰 *Special Package Price:* ₹3,800 (MRP: ₹8,750)');
    expect(msg).toContain('👤 *Patient Name:* Rahul Sharma');
    expect(msg).not.toContain('Optional Blank');
    expect(msg).not.toContain('Optional Null');
    expect(msg).not.toContain('\uFFFD');
    expect(msg).not.toContain('\uFE0F');
    expect(lines[lines.length - 1]).toBe('Sent via Henotic Diagnostics Portal');
  });

  it('supports optional priority banner and strips U+FE0F from emoji inputs', () => {
    const msg = buildWhatsAppBookingMessage({
      title: 'new color doppler study booking request',
      priorityBanner: 'URGENT / SUSPECTED DVT SAME-DAY TRIAGE',
      serviceDetails: [{ icon: '🔎', label: 'Selected Scan', value: 'DVT Doppler' }],
      patientDetails: [{ icon: '🗓️', label: 'Preferred Date', value: '2026-12-27' }],
      portalName: 'Vascular Doppler Portal',
    });

    expect(msg).toContain('*NEW COLOR DOPPLER STUDY BOOKING REQUEST*');
    expect(msg).toContain('🚨 *URGENT / SUSPECTED DVT SAME-DAY TRIAGE*');
    expect(msg).toContain('🗓 *Preferred Date:* 2026-12-27');
    expect(msg).not.toContain('\uFE0F');
    expect(msg.endsWith('Sent via Henotic Diagnostics Vascular Doppler Portal')).toBe(true);
  });

  it('formats INR prices cleanly with and without MRP', () => {
    expect(formatWhatsAppPrice(3800, 8750)).toBe('₹3,800 (MRP: ₹8,750)');
    expect(formatWhatsAppPrice(4500)).toBe('₹4,500');
    expect(formatWhatsAppPrice(4500, 4500)).toBe('₹4,500');
    expect(formatWhatsAppPrice(0, 5000)).toBeUndefined();
    expect(formatWhatsAppPrice(undefined, 5000)).toBeUndefined();
  });

  it('builds api.whatsapp.com/send URLs that round-trip special characters and emojis', () => {
    const raw = [
      '*NEW 128-SLICE CT SCAN BOOKING REQUEST*',
      WHATSAPP_DIVIDER,
      '🔎 *Enquiry Page:* CT & HRCT #1 (+Contrast)',
      '💰 *Official Rate:* ₹4,500 (MRP: ₹6,000)',
    ].join('\n');

    const url = buildWhatsAppSendUrl(raw, '+91 88793-27184');
    const parsed = new URL(url);
    expect(parsed.origin).toBe('https://api.whatsapp.com');
    expect(parsed.pathname).toBe('/send');
    expect(parsed.searchParams.get('phone')).toBe(DEFAULT_HENOTIC_WHATSAPP_NUMBER);
    expect(parsed.searchParams.get('text')).toBe(raw);
    expect(url).not.toContain('wa.me');
  });

  it('ensures all 24 booking modals and site-wide forms use the unified WhatsApp builder', () => {
    const missing: string[] = [];
    for (const rel of UNIFIED_BOOKING_FILES) {
      const full = path.join(ROOT, rel);
      const src = fs.readFileSync(full, 'utf8');
      const hasImport = src.includes('@/lib/whatsapp/booking-message');
      const hasBuilder = src.includes('buildWhatsAppBookingMessage');
      const hasUrl = src.includes('buildWhatsAppSendUrl');
      if (!hasImport || !hasBuilder || !hasUrl) {
        missing.push(
          `${rel} (import=${hasImport}, builder=${hasBuilder}, url=${hasUrl})`,
        );
      }
    }
    expect(missing).toEqual([]);
  });
});
