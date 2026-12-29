import 'server-only';
import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { payloadFind, payloadFindBySlug, payloadFindGlobal } from '@/lib/payload/client';
import { CACHE_TAGS } from '@/lib/cache/tags';
import type {
  PayloadLiverFibroscanPage,
  PayloadLiverFibroscanPanel,
  PayloadLiverFibroscanTrust,
  PayloadMediaUpload,
  PayloadTextRow,
} from '@/types/payload';
import {
  LIVER_FIBROSCAN_CATALOG,
  STATIC_LIVER_TRUST_CONTENT,
  getLiverGuideBySlug as getStaticLiverGuideBySlug,
  getLiverPageBySlug,
  localizeLiverPageData,
  resolveCanonicalLiverPillarSlug,
  type LiverFibroscanCatalogItem,
  type LiverFibroscanCategory,
  type LiverGuideContent,
  type LiverLocationContext,
  type LiverModalityKind,
  type LiverPageContent,
  type LiverPageData,
  type LiverTrustContent,
} from '@/config/liver-fibroscan';

const REVALIDATE_SECONDS = 86400;

const VALID_CATEGORIES: LiverFibroscanCategory[] = [
  'Core FibroScan® VCTE & Liver Stiffness',
  'Fatty Liver, CAP™ Steatosis & MASLD / MASH',
  'Cirrhosis, Portal Hypertension & Spleen Elastography',
  'Viral Hepatitis, Alcohol, Autoimmune & Biliary Fibrosis',
];

const VALID_MODALITIES: LiverModalityKind[] = [
  'FibroScan® VCTE (kPa)',
  'FibroScan® CAP™ + VCTE',
  'Spleen + Liver SSM (100 Hz)',
  'XL / Pediatric Probe VCTE',
];

const STATIC_BY_SLUG = new Map(LIVER_FIBROSCAN_CATALOG.map((item) => [item.slug, item]));
const STATIC_BY_SRNO = new Map(LIVER_FIBROSCAN_CATALOG.map((item) => [item.srNo, item]));

function payloadBaseUrl(): string {
  return process.env.PAYLOAD_CMS_URL?.replace(/\/+$/, '') || '';
}

function absoluteMediaUrl(url: string | undefined): string | undefined {
  if (!url) return undefined;
  if (/^https?:\/\//i.test(url) || url.startsWith('/images/')) return url;
  const base = payloadBaseUrl();
  return base ? `${base}${url.startsWith('/') ? '' : '/'}${url}` : undefined;
}

function mediaUrl(
  media: PayloadMediaUpload | string | null | undefined,
  fallback?: string,
): string | undefined {
  if (media && typeof media === 'object' && media.url) return absoluteMediaUrl(media.url);
  return fallback || undefined;
}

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

function mapPanelDoc(
  doc: PayloadLiverFibroscanPanel,
  idx: number,
): LiverFibroscanCatalogItem | null {
  const price = doc.pricing?.sellingPrice;
  if (!doc.title || typeof price !== 'number' || price <= 0) return null;

  const srNoFromCode = Number.parseInt((doc.code || '').replace(/\D+/g, ''), 10);
  const srNo = Number.isFinite(srNoFromCode) && srNoFromCode > 0 ? srNoFromCode : idx + 1;
  const fallback =
    STATIC_BY_SRNO.get(srNo) ?? (doc.slug ? STATIC_BY_SLUG.get(doc.slug) : undefined);

  const mrp =
    typeof doc.pricing?.mrp === 'number' && doc.pricing.mrp >= price
      ? doc.pricing.mrp
      : (fallback?.mrp ?? price);
  const savings = Math.max(0, mrp - price);
  const discountPct = mrp > 0 ? Math.round((savings / mrp) * 100) : 0;

  const category = VALID_CATEGORIES.includes(doc.category as LiverFibroscanCategory)
    ? (doc.category as LiverFibroscanCategory)
    : (fallback?.category ?? 'Core FibroScan® VCTE & Liver Stiffness');

  const modality = VALID_MODALITIES.includes(doc.modality as LiverModalityKind)
    ? (doc.modality as LiverModalityKind)
    : (fallback?.modality ?? 'FibroScan® VCTE (kPa)');

  const slug = doc.slug?.trim() || fallback?.slug;
  if (!slug) return null;

  return {
    srNo,
    slug,
    name: doc.title,
    shortLabel: doc.shortLabel || fallback?.shortLabel || doc.title,
    category,
    modality,
    mrp,
    price,
    savings,
    discountPct,
    fastingWindow: doc.fastingWindow || fallback?.fastingWindow || '3 hr light fast',
    scanWindow: doc.scanWindow || fallback?.scanWindow || '10–15 min scan',
    reportTat: doc.reportTat || fallback?.reportTat || '~2 hr MD PDF',
    description: doc.subtitle || fallback?.description || `${category} protocol`,
    searchTerms: doc.shortTag || fallback?.searchTerms,
    featured: typeof doc.popular === 'boolean' ? doc.popular : fallback?.featured,
  };
}

function mergePage(
  doc: PayloadLiverFibroscanPage | null,
  base: LiverPageContent,
): LiverPageContent {
  if (!doc) return base;
  const pi = doc.primaryImage;
  const piUrl = mediaUrl(pi?.media, pi?.url);

  return {
    ...base,
    keyword: doc.keyword || base.keyword,
    secondaryKeywords: textRows(doc.secondaryKeywords) ?? base.secondaryKeywords,
    metaTitle: doc.metaTitle || base.metaTitle,
    metaDescription: doc.metaDescription || base.metaDescription,
    h1: doc.h1 || base.h1,
    heroSubtitle: doc.heroSubtitle || base.heroSubtitle,
    eyebrow: doc.eyebrow || base.eyebrow,
    intro: doc.intro || base.intro,
    quickAnswer: doc.quickAnswer || base.quickAnswer,
    primaryImage: piUrl
      ? {
          url: piUrl,
          alt: pi?.alt || base.primaryImage.alt,
          title: base.primaryImage.title,
          caption: pi?.caption || base.primaryImage.caption,
          width: pi?.width ?? base.primaryImage.width,
          height: pi?.height ?? base.primaryImage.height,
        }
      : base.primaryImage,
    whoShouldBook: textRows(doc.whoShouldBook) ?? base.whoShouldBook,
    sections: nonEmpty(doc.sections?.filter((s) => s?.heading && s?.body)) ?? base.sections,
    faqs:
      nonEmpty(doc.faqs?.filter((f) => f?.question && f?.answer))?.map((f, i) => ({
        question: f.question,
        answer: f.answer,
        topic: base.faqs[i]?.topic,
        keyTakeaway: base.faqs[i]?.keyTakeaway,
      })) ?? base.faqs,
    relatedSlugs: textRows(doc.relatedSlugs) ?? base.relatedSlugs,
    lastReviewed: doc.lastReviewed?.slice(0, 10) || base.lastReviewed,
  };
}

function mergeTrust(doc: PayloadLiverFibroscanTrust | null): LiverTrustContent {
  const base = STATIC_LIVER_TRUST_CONTENT;
  if (!doc) return base;

  const ratingValue =
    typeof doc.googleRating?.rating === 'number' && doc.googleRating.rating > 0
      ? String(doc.googleRating.rating)
      : base.googleRating.ratingValue;
  const reviewCount =
    typeof doc.googleRating?.reviewCount === 'number' && doc.googleRating.reviewCount > 0
      ? `${new Intl.NumberFormat('en-IN').format(doc.googleRating.reviewCount)}+`
      : base.googleRating.reviewCount;

  return {
    ...base,
    googleRating: {
      ...base.googleRating,
      ratingValue,
      reviewCount,
    },
    facilityGallery:
      nonEmpty(doc.infrastructure)?.map((item, i) => ({
        title: item.title,
        subtitle: item.subtitle ?? base.facilityGallery[i]?.subtitle ?? '',
        tag: item.tag ?? base.facilityGallery[i]?.tag ?? 'FibroScan Suite',
        zone: base.facilityGallery[i]?.zone ?? 'FibroScan Suite',
        highlight: base.facilityGallery[i]?.highlight ?? 'Dedicated Elastography Room',
        accentBarClass: base.facilityGallery[i]?.accentBarClass ?? 'bg-gradient-to-r from-purple-600 to-indigo-500',
        durationTag: base.facilityGallery[i]?.durationTag ?? '10 Min',
        image: mediaUrl(item.image, item.imageUrl) ?? base.facilityGallery[i]?.image ?? '',
        alt:
          item.title ||
          base.facilityGallery[i]?.alt ||
          'FibroScan liver elastography suite at Henotic Diagnostics',
        objectPosition: base.facilityGallery[i]?.objectPosition ?? 'object-center',
      })) ?? base.facilityGallery,
    leaders:
      nonEmpty(doc.doctors)?.map((d, i) => ({
        name: d.name,
        role: d.roleTitle ?? base.leaders[i]?.role ?? 'Senior Consultant — Hepatology & Radiology',
        tenureBadge: base.leaders[i]?.tenureBadge ?? 'Board-Certified',
        governancePillar: base.leaders[i]?.governancePillar ?? 'Elastography QA Governance',
        accentBarClass: base.leaders[i]?.accentBarClass ?? 'bg-gradient-to-r from-purple-600 to-indigo-500',
        degrees: d.degrees ?? base.leaders[i]?.degrees ?? '',
        registration: d.registration ?? base.leaders[i]?.registration ?? '',
        bio: d.bio ?? base.leaders[i]?.bio ?? '',
        focus: textRows(d.focus) ?? base.leaders[i]?.focus ?? [],
        image: mediaUrl(d.image, d.imageUrl) ?? base.leaders[i]?.image ?? '',
      })) ?? base.leaders,
    certificates:
      nonEmpty(doc.certificates)?.map((c, i) => ({
        id: c.certId || base.certificates[i]?.id || `cert-${i}`,
        name: c.name,
        authority: c.authority ?? base.certificates[i]?.authority ?? '',
        code: base.certificates[i]?.code ?? '',
        scopeTag: base.certificates[i]?.scopeTag ?? 'Accredited',
        accentBarClass: base.certificates[i]?.accentBarClass ?? 'bg-gradient-to-r from-emerald-500 to-teal-500',
        badgeToneClass:
          base.certificates[i]?.badgeToneClass ??
          'bg-emerald-50 text-emerald-900 border-emerald-200',
        logo: mediaUrl(c.logo, c.logoUrl) ?? base.certificates[i]?.logo ?? '',
        certImage: mediaUrl(c.certImage, c.certImageUrl) ?? base.certificates[i]?.certImage ?? '',
        desc: c.desc ?? base.certificates[i]?.desc ?? '',
      })) ?? base.certificates,
    awards:
      nonEmpty(doc.awards)?.map((a, i) => ({
        id: a.awardId || base.awards[i]?.id || `award-${i}`,
        title: a.title,
        category: a.category ?? base.awards[i]?.category ?? '',
        year: a.year ?? base.awards[i]?.year ?? '',
        organization: a.organization ?? base.awards[i]?.organization ?? '',
        description: a.description ?? base.awards[i]?.description ?? '',
        image: mediaUrl(a.image, a.imageUrl) ?? base.awards[i]?.image ?? '',
        badgeLabel: a.badgeLabel ?? base.awards[i]?.badgeLabel ?? a.category ?? 'Clinical Excellence',
      })) ?? base.awards,
    testimonials:
      nonEmpty(doc.testimonials)?.map((t, i) => ({
        id: base.testimonials[i]?.id ?? i + 1,
        name: t.name,
        service: t.service ?? base.testimonials[i]?.service ?? 'FibroScan® Test',
        domainLabel: base.testimonials[i]?.domainLabel ?? 'Patient Experience',
        outcomeTag: base.testimonials[i]?.outcomeTag ?? 'Verified Visit',
        accentBarClass: base.testimonials[i]?.accentBarClass ?? 'bg-gradient-to-r from-purple-600 to-indigo-500',
        domainToneClass: base.testimonials[i]?.domainToneClass ?? 'bg-purple-50 text-purple-900 border-purple-200',
        quote: t.quote,
        image: mediaUrl(t.image, t.imageUrl) ?? base.testimonials[i]?.image ?? '',
      })) ?? base.testimonials,
  };
}

const getCachedCatalog = unstable_cache(
  async (): Promise<{ catalog: LiverFibroscanCatalogItem[]; source: 'payload' | 'static' }> => {
    try {
      const res = await payloadFind(
        'liver-fibroscan-panels',
        {
          where: { isActive: { not_equals: false } },
          limit: 150,
          sort: 'sortOrder',
          depth: 1,
        },
        REVALIDATE_SECONDS,
      );
      const docs = res?.docs ?? [];
      if (docs.length === 0) {
        return { catalog: LIVER_FIBROSCAN_CATALOG, source: 'static' };
      }
      const mapped = docs
        .map((d, i) => mapPanelDoc(d, i))
        .filter((x): x is LiverFibroscanCatalogItem => Boolean(x));
      return mapped.length >= 90
        ? { catalog: mapped, source: 'payload' }
        : { catalog: LIVER_FIBROSCAN_CATALOG, source: 'static' };
    } catch (err) {
      console.warn(
        '[liver-fibroscan] Payload catalog fetch failed, using static fallback:',
        err,
      );
      return { catalog: LIVER_FIBROSCAN_CATALOG, source: 'static' };
    }
  },
  ['liver-fibroscan-catalog-v1'],
  {
    revalidate: REVALIDATE_SECONDS,
    tags: [CACHE_TAGS.liverFibroscan, CACHE_TAGS.liverFibroscanSilo],
  },
);

const getCachedTrust = unstable_cache(
  async (): Promise<{ trust: LiverTrustContent; source: 'payload' | 'static' }> => {
    try {
      const doc = await payloadFindGlobal('liver-fibroscan-trust', 1, REVALIDATE_SECONDS);
      return doc
        ? { trust: mergeTrust(doc), source: 'payload' }
        : { trust: STATIC_LIVER_TRUST_CONTENT, source: 'static' };
    } catch (err) {
      console.warn(
        '[liver-fibroscan] Payload trust fetch failed, using static fallback:',
        err,
      );
      return { trust: STATIC_LIVER_TRUST_CONTENT, source: 'static' };
    }
  },
  ['liver-fibroscan-trust-v1'],
  {
    revalidate: REVALIDATE_SECONDS,
    tags: [
      CACHE_TAGS.liverFibroscan,
      CACHE_TAGS.liverFibroscanTrust,
      CACHE_TAGS.liverFibroscanSilo,
    ],
  },
);

const fetchPageDoc = (slug: string) =>
  unstable_cache(
    async (): Promise<PayloadLiverFibroscanPage | null> => {
      try {
        return await payloadFindBySlug(
          'liver-fibroscan-pages',
          slug,
          1,
          REVALIDATE_SECONDS,
        );
      } catch (err) {
        console.warn(
          `[liver-fibroscan] Payload page fetch failed for ${slug}, using static fallback:`,
          err,
        );
        return null;
      }
    },
    ['liver-fibroscan-page-v1', slug],
    {
      revalidate: REVALIDATE_SECONDS,
      tags: [
        CACHE_TAGS.liverFibroscanPage(slug),
        CACHE_TAGS.liverFibroscan,
        CACHE_TAGS.liverFibroscanSilo,
      ],
    },
  )();

/**
 * Loads full Liver & FibroScan® page data from Payload CMS v3
 * with graceful fallback to the verified static 107-protocol catalog, 10 L3 pillars,
 * L2.5 sub-hub, and trust suite.
 */
export const getLiverCategoryHubData = cache(async () => {
  const [{ catalog, source: catalogSource }, { trust, source: trustSource }] =
    await Promise.all([getCachedCatalog(), getCachedTrust()]);
  return {
    catalog,
    trust,
    source: {
      catalog: catalogSource,
      trust: trustSource,
    },
  };
});

export const getLiverPageData = cache(
  async (
    slug: string,
    locationContext?: LiverLocationContext,
  ): Promise<LiverPageData | null> => {
    const clean = slug.toLowerCase();
    const isSubHub = clean === 'liver-fibrosis-assessment';
    const routeSlug = isSubHub
      ? 'liver-fibrosis-assessment'
      : resolveCanonicalLiverPillarSlug(clean);
    if (!routeSlug) return null;

    const basePage = getLiverPageBySlug(routeSlug);
    if (!basePage) return null;

    const [{ catalog, source: catalogSource }, { trust, source: trustSource }, pageDoc] =
      await Promise.all([getCachedCatalog(), getCachedTrust(), fetchPageDoc(routeSlug)]);

    const baseData: LiverPageData = {
      routeSlug,
      page: mergePage(pageDoc, basePage),
      catalog,
      trust,
      source: {
        page: pageDoc ? 'payload' : 'static',
        catalog: catalogSource,
        trust: trustSource,
      },
    };

    return locationContext
      ? localizeLiverPageData(baseData, locationContext)
      : baseData;
  },
);

export const getLiverGuideData = cache(
  async (slug: string): Promise<LiverGuideContent | null> => {
    return getStaticLiverGuideBySlug(slug) ?? null;
  },
);
