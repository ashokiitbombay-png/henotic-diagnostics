import { CONDITIONS, type MedicalCondition } from '@/config/conditions';
import { getPricingForService } from '@/config/pricing';
import { routesConfig } from '@/config/routes';
import type { SupportedLocale } from '@/lib/i18n/translations';

export interface MatchedServiceInfo {
  slug: string;
  label: string;
  href: string;
  henoticPrice: number | null;
  marketPrice: number | null;
  savingsPct: number | null;
}

export interface SymptomMatchResult {
  id: string;
  title: string;
  description: string;
  bodySystem: string;
  urgencyLevel: MedicalCondition['urgencyLevel'];
  score: number;
  matchedSymptoms: string[];
  allSymptoms: string[];
  conditionHref: string;
  recommendedServices: MatchedServiceInfo[];
}

export interface SymptomMatcherOutput {
  urgentCareBanner: boolean;
  matches: SymptomMatchResult[];
  totalConditionsSearched: number;
}

export const CLINICAL_BODY_SYSTEMS = [
  'Musculoskeletal',
  'Cardiovascular',
  'Neurological',
  'Reproductive',
  'Urological',
  'Gastrointestinal',
  'Endocrine',
  'Oncological',
] as const;

export interface SymptomChip {
  query: string;
  labels: Record<SupportedLocale, string>;
}

export const POPULAR_SYMPTOM_CHIPS: SymptomChip[] = [
  { query: 'back pain', labels: { en: 'Back Pain', hi: 'कमर दर्द', mr: 'पाठदुखी' } },
  { query: 'knee pain', labels: { en: 'Knee Pain', hi: 'घुटने का दर्द', mr: 'गुडघेदुखी' } },
  { query: 'chest pain', labels: { en: 'Chest Pain', hi: 'सीने में दर्द', mr: 'छातीत दुखणे' } },
  { query: 'headache', labels: { en: 'Headache', hi: 'सिर दर्द', mr: 'डोकेदुखी' } },
  { query: 'fatty liver', labels: { en: 'Fatty Liver', hi: 'फैटी लिवर', mr: 'फॅटी लिव्हर' } },
  { query: 'thyroid', labels: { en: 'Thyroid / Fatigue', hi: 'थायरॉइड / थकान', mr: 'थायरॉईड / थकवा' } },
  { query: 'kidney', labels: { en: 'Kidney / Urinary', hi: 'किडनी / मूत्र समस्या', mr: 'किडनी / लघवी त्रास' } },
  { query: 'pregnancy', labels: { en: 'Pregnancy Care', hi: 'गर्भधारणा देखभाल', mr: 'गर्भधारणा तपासणी' } },
];

/** Maps common Hindi/Marathi/colloquial patient terms to canonical English symptom tokens. */
const MULTILINGUAL_SYMPTOM_MAP: Array<[RegExp, string]> = [
  [/कमर\s*दर्द|पीठ\s*दर्द|पाठदुखी|पाठीचे\s*दुखणे/gi, 'back pain'],
  [/घुटने\s*का\s*दर्द|गुडघेदुखी|गुडघा\s*दुखणे/gi, 'knee pain'],
  [/जोड़ों?\s*का\s*दर्द|सांधेदुखी/gi, 'joint pain'],
  [/सीने\s*में\s*दर्द|छाती\s*दुखना|छातीत\s*दुखणे/gi, 'chest pain'],
  [/सांस\s*फूलना|दम\s*लागणे/gi, 'shortness of breath'],
  [/सिर\s*दर्द|डोकेदुखी/gi, 'headache'],
  [/चक्कर|चक्कर\s*आना|भोवळ/gi, 'dizziness'],
  [/थायरॉइड|थायरॉईड/gi, 'thyroid'],
  [/मधुमेह|शुगर|साखर/gi, 'diabetes'],
  [/फैटी\s*लिवर|लिवर|फॅटी\s*लिव्हर|यकृत/gi, 'liver'],
  [/पेट\s*दर्द|पोटदुखी/gi, 'abdominal pain'],
  [/किडनी|गुर्दा|मूत्र\s*पत्थरी|मूतखडा/gi, 'kidney'],
  [/गर्भधारणा|गर्भवती|प्रेगनेंसी/gi, 'pregnancy'],
  [/हड्डी|हाड|हाडांची/gi, 'bone'],
  [/कैंसर|कर्करोग/gi, 'cancer'],
  [/थकान|कमजोरी|अशक्तपणा/gi, 'fatigue'],
  [/लकवा|स्ट्रोक|अचानक\s*कमजोरी/gi, 'stroke'],
];

const RED_FLAG_RE =
  /\b(chest pain|shortness of breath|breathlessness|stroke|sudden weakness|slurred speech|severe headache|cardiac arrest|heart attack|fainting|unconscious)\b|छाती\s*दुखना|छातीत\s*दुखणे|सीने\s*में\s*दर्द|सांस\s*फूलना|दम\s*लागणे|लकवा/i;

function normalizeSymptomQuery(raw: string): string {
  let normalized = (raw || '').trim();
  for (const [pattern, replacement] of MULTILINGUAL_SYMPTOM_MAP) {
    normalized = normalized.replace(pattern, ` ${replacement} `);
  }
  return normalized.toLowerCase().replace(/\s+/g, ' ').trim();
}

function formatServiceLabel(slug: string): string {
  return slug
    .split('-')
    .map((word) => {
      if (['mri', 'ct', 'pet', 'ecg', 'cbc', 'bmd', 'nt', 'hsg', 'ssg', 'hba1c', 'nipt', 'dexa'].includes(word)) {
        return word.toUpperCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

function enrichService(slug: string): MatchedServiceInfo {
  const pricing = getPricingForService(slug);
  let href = routesConfig.services;
  try {
    href = routesConfig.getServiceUrl(slug);
  } catch {
    href = routesConfig.services;
  }

  return {
    slug,
    label: pricing?.serviceName || formatServiceLabel(slug),
    href,
    henoticPrice: pricing?.henoticPrice ?? null,
    marketPrice: pricing?.marketPrice ?? null,
    savingsPct: pricing?.savings ?? null,
  };
}

/**
 * Matches free-text or chip-selected symptoms (English, Hindi, or Marathi) against
 * Henotic's 85+ clinical `CONDITIONS` catalog, detects urgent red-flag symptoms,
 * and enriches recommended diagnostic services with verified transparent pricing.
 */
export function matchSymptomsToTests(input: {
  query?: string;
  selectedSymptoms?: string[];
  bodySystem?: string;
  limit?: number;
}): SymptomMatcherOutput {
  const rawQuery = (input.query || '').trim();
  const selected = (input.selectedSymptoms || []).map((s) => s.trim()).filter(Boolean);
  const combinedRaw = [rawQuery, ...selected].filter(Boolean).join(' ');
  const normalizedCombined = normalizeSymptomQuery(combinedRaw);
  const tokens = normalizedCombined
    .split(/[\s,;+/]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);
  const bodyFilter = (input.bodySystem || '').trim().toLowerCase();
  const limit = Math.max(1, Math.min(20, input.limit ?? 8));

  const urgentCareBanner = RED_FLAG_RE.test(combinedRaw) || RED_FLAG_RE.test(normalizedCombined);

  const pool =
    bodyFilter && bodyFilter !== 'all'
      ? CONDITIONS.filter((c) => c.bodySystem.toLowerCase() === bodyFilter)
      : CONDITIONS;

  if (!normalizedCombined) {
    const defaults = pool.slice(0, limit).map((cond) => ({
      id: cond.id,
      title: cond.title,
      description: cond.description,
      bodySystem: cond.bodySystem,
      urgencyLevel: cond.urgencyLevel,
      score: 1,
      matchedSymptoms: [],
      allSymptoms: cond.symptoms,
      conditionHref: `/conditions/${cond.id}`,
      recommendedServices: cond.recommendedServices.slice(0, 4).map(enrichService),
    }));
    return {
      urgentCareBanner: false,
      matches: defaults,
      totalConditionsSearched: CONDITIONS.length,
    };
  }

  const scored: SymptomMatchResult[] = [];
  for (const cond of pool) {
    const titleLow = cond.title.toLowerCase();
    const descLow = cond.description.toLowerCase();
    const sysLow = cond.bodySystem.toLowerCase();
    const matchedSymptoms: string[] = [];
    let score = 0;

    if (titleLow === normalizedCombined) score += 120;
    else if (titleLow.includes(normalizedCombined)) score += 70;
    else if (normalizedCombined.includes(titleLow)) score += 55;

    for (const sym of cond.symptoms) {
      const symLow = sym.toLowerCase();
      if (normalizedCombined.includes(symLow) || symLow.includes(normalizedCombined)) {
        score += 35;
        matchedSymptoms.push(sym);
      } else {
        const hitCount = tokens.filter((t) => symLow.includes(t)).length;
        if (hitCount > 0) {
          score += hitCount * 12;
          matchedSymptoms.push(sym);
        }
      }
    }

    for (const token of tokens) {
      if (titleLow.includes(token)) score += 18;
      if (descLow.includes(token)) score += 6;
      if (sysLow.includes(token)) score += 10;
    }

    if (score > 0) {
      if (cond.urgencyLevel === 'urgent') score += 5;
      scored.push({
        id: cond.id,
        title: cond.title,
        description: cond.description,
        bodySystem: cond.bodySystem,
        urgencyLevel: cond.urgencyLevel,
        score,
        matchedSymptoms: Array.from(new Set(matchedSymptoms)).slice(0, 4),
        allSymptoms: cond.symptoms,
        conditionHref: `/conditions/${cond.id}`,
        recommendedServices: cond.recommendedServices.slice(0, 5).map(enrichService),
      });
    }
  }

  scored.sort((a, b) => b.score - a.score);

  return {
    urgentCareBanner,
    matches: scored.slice(0, limit),
    totalConditionsSearched: CONDITIONS.length,
  };
}
