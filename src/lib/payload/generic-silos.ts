import 'server-only';
import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { payloadFindBySlug } from '@/lib/payload/client';
import { CACHE_TAGS } from '@/lib/cache/tags';
import type {
  PayloadSpecialtySiloCategory,
  PayloadSpecialtySiloGuide,
  PayloadSpecialtySiloService,
  PayloadTextRow,
} from '@/types/payload';
import {
  getGenericSiloCategory,
  getGenericSiloGuideBySlug,
  getGenericSiloService,
  type GenericSiloCategoryConfig,
  type GenericSiloComparisonGuide,
  type GenericSiloServiceProfile,
} from '@/config/generic-silos';

const REVALIDATE_SECONDS = 86400;

function textRows(rows: PayloadTextRow[] | undefined): string[] | undefined {
  if (!Array.isArray(rows)) return undefined;
  const out = rows
    .map((r) => (typeof r === 'string' ? r : r?.text ?? r?.value ?? ''))
    .map((s) => s.trim())
    .filter(Boolean);
  return out.length ? out : undefined;
}

function nonEmpty<T>(arr: T[] | undefined): T[] | undefined {
  return Array.isArray(arr) && arr.length > 0 ? arr : undefined;
}

function mergeCategory(
  doc: PayloadSpecialtySiloCategory | null,
  base: GenericSiloCategoryConfig,
): GenericSiloCategoryConfig {
  if (!doc) return base;
  const rawHeaders = textRows(doc.modalityComparisonHeaders);
  const modalityComparisonHeaders: [string, string, string, string] =
    rawHeaders && rawHeaders.length === 4
      ? [rawHeaders[0], rawHeaders[1], rawHeaders[2], rawHeaders[3]]
      : base.modalityComparisonHeaders;

  const reviewer = doc.clinicalReviewer;
  return {
    ...base,
    eyebrow: doc.eyebrow || base.eyebrow,
    h1: doc.h1 || base.h1,
    metaTitle: doc.metaTitle || base.metaTitle,
    metaDescription: doc.metaDescription || base.metaDescription,
    quickAnswer: doc.quickAnswer || base.quickAnswer,
    heroGradientClass: doc.heroGradientClass || base.heroGradientClass,
    accentBadgeClass: doc.accentBadgeClass || base.accentBadgeClass,
    clinicalReviewer: {
      name: reviewer?.name || base.clinicalReviewer.name,
      credentials: reviewer?.credentials || base.clinicalReviewer.credentials,
      role: reviewer?.role || base.clinicalReviewer.role,
    },
    accreditationBadges: textRows(doc.accreditationBadges) ?? base.accreditationBadges,
    modalityComparisonTitle: doc.modalityComparisonTitle || base.modalityComparisonTitle,
    modalityComparisonHeaders,
    modalityComparisonRows:
      nonEmpty(doc.modalityComparisonRows?.filter((r) => r?.label && r?.col1)) ??
      base.modalityComparisonRows,
    prepProtocolCards:
      nonEmpty(doc.prepProtocolCards?.filter((c) => c?.title && c?.detail)) ??
      base.prepProtocolCards,
    reportTatSummary: doc.reportTatSummary || base.reportTatSummary,
    collectionMode: doc.collectionMode || base.collectionMode,
    guideSlug: doc.guideSlug || base.guideSlug,
    guideTitle: doc.guideTitle || base.guideTitle,
    guideCtaSummary: doc.guideCtaSummary || base.guideCtaSummary,
    featuredSlugs: textRows(doc.featuredSlugs) ?? base.featuredSlugs,
    faqs: nonEmpty(doc.faqs?.filter((f) => f?.question && f?.answer)) ?? base.faqs,
  };
}

function mergeService(
  doc: PayloadSpecialtySiloService | null,
  base: GenericSiloServiceProfile,
): GenericSiloServiceProfile {
  if (!doc) return base;
  const code = doc.snomedOrLoincCode;
  return {
    ...base,
    displayName: doc.displayName || base.displayName,
    metaTitle: doc.metaTitle || base.metaTitle,
    metaDescription: doc.metaDescription || base.metaDescription,
    h1: doc.h1 || base.h1,
    tagline: doc.tagline || base.tagline,
    quickAnswer: doc.quickAnswer || base.quickAnswer,
    clinicalIndications: textRows(doc.clinicalIndications) ?? base.clinicalIndications,
    preparationSteps: textRows(doc.preparationSteps) ?? base.preparationSteps,
    sampleOrModality: doc.sampleOrModality || base.sampleOrModality,
    reportTat: doc.reportTat || base.reportTat,
    clinicalNote: doc.clinicalNote || base.clinicalNote,
    snomedOrLoincCode: {
      system: code?.system || base.snomedOrLoincCode.system,
      code: code?.code || base.snomedOrLoincCode.code,
      label: code?.label || base.snomedOrLoincCode.label,
    },
    faqs: nonEmpty(doc.faqs?.filter((f) => f?.question && f?.answer)) ?? base.faqs,
  };
}

function mergeGuide(
  doc: PayloadSpecialtySiloGuide | null,
  base: GenericSiloComparisonGuide,
): GenericSiloComparisonGuide {
  if (!doc) return base;
  const rawHeaders = textRows(doc.comparisonHeaders);
  const comparisonHeaders: [string, string, string, string] =
    rawHeaders && rawHeaders.length === 4
      ? [rawHeaders[0], rawHeaders[1], rawHeaders[2], rawHeaders[3]]
      : base.comparisonHeaders;

  return {
    ...base,
    categoryTitle: doc.categoryTitle || base.categoryTitle,
    keyword: doc.keyword || base.keyword,
    eyebrow: doc.eyebrow || base.eyebrow,
    metaTitle: doc.metaTitle || base.metaTitle,
    metaDescription: doc.metaDescription || base.metaDescription,
    h1: doc.h1 || base.h1,
    heroSubtitle: doc.heroSubtitle || base.heroSubtitle,
    heroImage: doc.heroImage || base.heroImage,
    heroImageAlt: doc.heroImageAlt || base.heroImageAlt,
    quickAnswer: doc.quickAnswer || base.quickAnswer,
    comparisonHeaders,
    comparisonRows:
      nonEmpty(doc.comparisonRows?.filter((r) => r?.dimension && r?.col1)) ??
      base.comparisonRows,
    decisionCards:
      nonEmpty(
        doc.decisionCards?.filter((c) => c?.title && c?.href)?.map((c, idx) => ({
          id: c.cardId || base.decisionCards[idx]?.id || `card-${idx}`,
          badge: c.badge || base.decisionCards[idx]?.badge || 'Clinical Option',
          title: c.title,
          recommended: c.recommended || base.decisionCards[idx]?.recommended || '',
          reason: c.reason || base.decisionCards[idx]?.reason || '',
          href: c.href || base.decisionCards[idx]?.href || '/services',
          ctaLabel: c.ctaLabel || base.decisionCards[idx]?.ctaLabel || 'Explore →',
        })),
      ) ?? base.decisionCards,
    sections: nonEmpty(doc.sections?.filter((s) => s?.heading && s?.body)) ?? base.sections,
    faqs: nonEmpty(doc.faqs?.filter((f) => f?.question && f?.answer)) ?? base.faqs,
    relatedServiceLinks:
      nonEmpty(doc.relatedServiceLinks?.filter((l) => l?.label && l?.href)) ??
      base.relatedServiceLinks,
  };
}

const fetchCategoryDoc = (slug: string) =>
  unstable_cache(
    async (): Promise<PayloadSpecialtySiloCategory | null> => {
      try {
        return await payloadFindBySlug(
          'specialty-silo-categories',
          slug,
          1,
          REVALIDATE_SECONDS,
        );
      } catch (err) {
        console.warn(`[specialty-silos] Payload category fetch failed for ${slug}:`, err);
        return null;
      }
    },
    ['specialty-silo-category-v1', slug],
    {
      revalidate: REVALIDATE_SECONDS,
      tags: [CACHE_TAGS.specialtySiloCategories, CACHE_TAGS.specialtySiloSilo],
    },
  )();

const fetchServiceDoc = (slug: string) =>
  unstable_cache(
    async (): Promise<PayloadSpecialtySiloService | null> => {
      try {
        return await payloadFindBySlug('specialty-silo-services', slug, 1, REVALIDATE_SECONDS);
      } catch (err) {
        console.warn(`[specialty-silos] Payload service fetch failed for ${slug}:`, err);
        return null;
      }
    },
    ['specialty-silo-service-v1', slug],
    {
      revalidate: REVALIDATE_SECONDS,
      tags: [
        CACHE_TAGS.specialtySiloService(slug),
        CACHE_TAGS.specialtySiloServices,
        CACHE_TAGS.specialtySiloSilo,
        CACHE_TAGS.service(slug),
      ],
    },
  )();

const fetchGuideDoc = (slug: string) =>
  unstable_cache(
    async (): Promise<PayloadSpecialtySiloGuide | null> => {
      try {
        return await payloadFindBySlug('specialty-silo-guides', slug, 1, REVALIDATE_SECONDS);
      } catch (err) {
        console.warn(`[specialty-silos] Payload guide fetch failed for ${slug}:`, err);
        return null;
      }
    },
    ['specialty-silo-guide-v1', slug],
    {
      revalidate: REVALIDATE_SECONDS,
      tags: [CACHE_TAGS.specialtySiloGuides, CACHE_TAGS.specialtySiloSilo],
    },
  )();

export const getSpecialtyCategoryData = cache(
  async (slug: string): Promise<GenericSiloCategoryConfig | undefined> => {
    const base = getGenericSiloCategory(slug);
    if (!base) return undefined;
    const doc = await fetchCategoryDoc(slug);
    return mergeCategory(doc, base);
  },
);

export const getSpecialtyServiceData = cache(
  async (slug: string): Promise<GenericSiloServiceProfile | undefined> => {
    const base = getGenericSiloService(slug);
    if (!base) return undefined;
    const doc = await fetchServiceDoc(slug);
    return mergeService(doc, base);
  },
);

export const getSpecialtyGuideData = cache(
  async (slug: string): Promise<GenericSiloComparisonGuide | undefined> => {
    const base = getGenericSiloGuideBySlug(slug);
    if (!base) return undefined;
    const doc = await fetchGuideDoc(slug);
    return mergeGuide(doc, base);
  },
);
