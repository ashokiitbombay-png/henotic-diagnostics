import { describe, it, expect, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';
import {
  SUPPORTED_LOCALES,
  TRANSLATIONS,
  isSupportedLocale,
  translate,
} from '@/lib/i18n/translations';
import { matchMultilingualAliases } from '@/lib/i18n/search-aliases';
import { matchSymptomsToTests } from '@/lib/clinical/symptom-matcher';
import { buildPersonalizedPrepPlan } from '@/lib/clinical/prep-checklist';
import {
  findNearestDiagnosticCenters,
  haversineDistanceKm,
} from '@/lib/clinical/nearest-center';
import {
  calculateAsianIndianBmi,
  calculateEgfrCkdEpi2021,
  calculateFib4Score,
  calculateHba1cToEag,
} from '@/lib/clinical/calculators';
import { GET as getNearestCentersApi } from '@/app/api/tools/nearest-centers/route';
import { buildSitemapShardXml } from '@/lib/pseo/sitemaps';
import { resetRateLimitMemoryStore } from '@/lib/rate-limit';

describe('Phase 5 — Advanced Patient UX, Interactive Clinical Tools & Multilingual (i18n)', () => {
  beforeEach(() => {
    resetRateLimitMemoryStore();
  });

  it('maintains 100% key parity across EN/HI/MR translations and resolves Devanagari search aliases', () => {
    const enKeys = Object.keys(TRANSLATIONS.en).sort();
    for (const locale of SUPPORTED_LOCALES) {
      expect(isSupportedLocale(locale)).toBe(true);
      const keys = Object.keys(TRANSLATIONS[locale]).sort();
      expect(keys).toEqual(enKeys);
      for (const k of keys) {
        expect(TRANSLATIONS[locale][k as keyof typeof TRANSLATIONS.en].trim().length).toBeGreaterThan(0);
      }
    }
    expect(isSupportedLocale('fr')).toBe(false);
    expect(translate('hi', 'tabSymptoms')).toBe('लक्षण मिलान');
    expect(translate('mr', 'tabCenters')).toBe('जवळचे केंद्र');

    expect(matchMultilingualAliases('मधुमेह')[0]?.url).toContain('calc=hba1c');
    expect(matchMultilingualAliases('छाती दुखना')[0]?.url).toContain('chest%20pain');
    expect(matchMultilingualAliases('पाठदुखी')[0]?.url).toContain('back%20pain');
    expect(matchMultilingualAliases('सोनोग्राफी')[0]?.url).toContain('ultrasound');
    expect(matchMultilingualAliases('egfr')[0]?.url).toContain('calc=egfr');
    expect(matchMultilingualAliases('fib-4')[0]?.url).toContain('calc=fib4');
  });

  it('matches English and Hindi/Marathi symptoms to priced diagnostic tests and flags urgent red flags', () => {
    const backPain = matchSymptomsToTests({ query: 'पाठदुखी' });
    expect(backPain.matches.length).toBeGreaterThan(0);
    expect(backPain.matches[0].id).toBe('back-pain');
    expect(backPain.matches[0].recommendedServices.some((s) => s.henoticPrice !== null)).toBe(true);
    expect(backPain.urgentCareBanner).toBe(false);

    const chestPain = matchSymptomsToTests({ query: 'छाती दुखना' });
    expect(chestPain.urgentCareBanner).toBe(true);
    expect(chestPain.matches.length).toBeGreaterThan(0);

    const routine = matchSymptomsToTests({ query: 'knee pain', bodySystem: 'Musculoskeletal' });
    expect(routine.matches.every((m) => m.bodySystem === 'Musculoskeletal')).toBe(true);
    expect(routine.matches[0].id).toBe('knee-pain');
  });

  it('builds time-stamped fasting & prep timelines with multi-test optimization and localized WhatsApp text', () => {
    const plan = buildPersonalizedPrepPlan({
      testIds: ['fasting-blood-lipid', 'ultrasound-abdomen'],
      appointmentTime24h: '09:30',
      locale: 'hi',
    });

    expect(plan.maxFastingHours).toBe(12);
    expect(plan.timeline.some((s) => s.timeLabel === 'Prev Day 9:30 PM')).toBe(true);
    expect(plan.timeline.some((s) => s.timeLabel === '8:30 AM' && s.category === 'hydration')).toBe(true);
    expect(plan.optimizationTips.some((t) => t.includes('fasting blood draw first'))).toBe(true);
    expect(plan.whatsappText).toContain('हेनोटिक डायग्नोस्टिक्स');

    const contrastPlan = buildPersonalizedPrepPlan({
      testIds: ['mri-with-contrast'],
      appointmentTime24h: '11:00',
      locale: 'mr',
    });
    expect(contrastPlan.requiresCreatinine).toBe(true);
    expect(contrastPlan.metalCheck).toBe(true);
    expect(contrastPlan.whatsappText).toContain('तपासणी तयारी चेकलिस्ट');
  });

  it('ranks nearest certified centers by PIN, GPS, and modality, and validates /api/tools/nearest-centers', async () => {
    expect(haversineDistanceKm(19.0431, 73.0779, 19.0431, 73.0779)).toBe(0);

    const kharghar = findNearestDiagnosticCenters({ pincode: '410210', limit: 5 });
    expect(kharghar.matches.length).toBeGreaterThan(0);
    expect(kharghar.matches[0].exactPinMatch).toBe(true);
    expect(kharghar.matches[0].pincode).toBe('410210');

    const andheriMri = findNearestDiagnosticCenters({
      lat: 19.1197,
      lng: 72.8464,
      modality: 'mri-scan',
      limit: 5,
    });
    expect(andheriMri.matches.length).toBeGreaterThan(0);
    expect(andheriMri.matches.every((m) => m.serviceCategories.includes('mri-scan'))).toBe(true);
    expect(andheriMri.matches[0].regionLabel.toLowerCase()).toContain('mumbai');

    const okRes = await getNearestCentersApi(
      new NextRequest('http://localhost:3000/api/tools/nearest-centers?pincode=410210&modality=mri-scan'),
    );
    expect(okRes.status).toBe(200);
    const okJson = await okRes.json();
    expect(okJson.matches.length).toBeGreaterThan(0);
    expect(okJson.matches.every((m: { serviceCategories: string[] }) => m.serviceCategories.includes('mri-scan'))).toBe(true);

    const badCoords = await getNearestCentersApi(
      new NextRequest('http://localhost:3000/api/tools/nearest-centers?lat=999&lng=73'),
    );
    expect(badCoords.status).toBe(400);
  });

  it('computes accurate clinical biomarker indices (Asian-Indian BMI, CKD-EPI 2021 eGFR, HbA1c eAG, FIB-4)', () => {
    // Asian-Indian BMI: 170cm / 70kg = 24.2 -> Overweight under Asia-Pacific cutoff!
    const bmi = calculateAsianIndianBmi({ heightCm: 170, weightKg: 70, waistCm: 90 });
    expect(bmi.bmi).toBe(24.2);
    expect(bmi.category).toContain('Overweight');
    expect(bmi.centralAdiposityFlag).toBe(true);

    // CKD-EPI 2021 race-free eGFR
    const egfrNormal = calculateEgfrCkdEpi2021({ creatinineMgDl: 1.0, ageYears: 50, sex: 'male' });
    expect(egfrNormal.egfr).toBeGreaterThanOrEqual(85);
    expect(egfrNormal.egfr).toBeLessThanOrEqual(96);
    expect(egfrNormal.kdigoStage).toBe('G1');
    expect(egfrNormal.severity).toBe('good');

    const egfrLow = calculateEgfrCkdEpi2021({ creatinineMgDl: 2.5, ageYears: 70, sex: 'female' });
    expect(egfrLow.egfr).toBeLessThan(30);
    expect(egfrLow.kdigoStage).toBe('G4');
    expect(egfrLow.contrastSafetyBand).toContain('Avoid Contrast');

    // HbA1c -> eAG (ADA formula)
    const a1cDiabetes = calculateHba1cToEag({ hba1cPercent: 6.5 });
    expect(a1cDiabetes.eagMgDl).toBe(140);
    expect(a1cDiabetes.category).toContain('Diabetes');

    const a1cNormal = calculateHba1cToEag({ hba1cPercent: 5.4 });
    expect(a1cNormal.eagMgDl).toBe(108);
    expect(a1cNormal.category).toContain('Normal');

    // FIB-4: (55 * 60) / (150 * sqrt(49)) = 3300 / 1050 = 3.14 -> High Risk
    const fibHigh = calculateFib4Score({ ageYears: 55, astUL: 60, altUL: 49, platelets10e9L: 150 });
    expect(fibHigh.score).toBe(3.14);
    expect(fibHigh.riskTier).toBe('High Risk');
    expect(fibHigh.suggestedTests.some((t) => t.slug === 'liver-fibroscan')).toBe(true);

    const fibLow = calculateFib4Score({ ageYears: 35, astUL: 22, altUL: 25, platelets10e9L: 280 });
    expect(fibLow.score).toBeLessThan(1.3);
    expect(fibLow.riskTier).toBe('Low Risk');
  });

  it('publishes /tools in the dynamic core.xml sitemap shard', () => {
    const coreXml = buildSitemapShardXml('core.xml');
    expect(coreXml).not.toBeNull();
    expect(coreXml).toContain('<loc>https://www.henoticdiagnostics.com/tools</loc>');
  });
});
