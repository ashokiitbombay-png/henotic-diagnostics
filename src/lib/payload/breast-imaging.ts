import 'server-only';
import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { payloadFind, payloadFindBySlug, payloadFindGlobal } from '@/lib/payload/client';
import { CACHE_TAGS } from '@/lib/cache/tags';
import type {
  PayloadBreastPage,
  PayloadBreastPanel,
  PayloadBreastTrust,
  PayloadMediaUpload,
  PayloadTextRow,
} from '@/types/payload';
import {
  ALL_BREAST_SERVICES,
  BREAST_CARE_PACKAGES,
  STATIC_BREAST_TRUST_CONTENT,
  formatBreastINR,
  getBreastPageBySlug,
  localizeBreastPageData,
  orderBreastPackagesForPage,
  resolveCanonicalBreastPillarSlug,
  type BreastCarePackage,
  type BreastLocationContext,
  type BreastPageContent,
  type BreastPageData,
  type BreastTrustContent,
} from '@/config/breast-imaging';

const REVALIDATE_SECONDS = 86400;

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

function mapPanel(
  doc: PayloadBreastPanel,
  base?: BreastCarePackage,
): BreastCarePackage | null {
  const mrpPrice = doc.pricing?.mrp ?? base?.mrpPrice;
  const offerPrice = doc.pricing?.sellingPrice ?? base?.offerPrice;
  if (!doc.code || !doc.title || mrpPrice == null || offerPrice == null) return base ?? null;
  const savingsNum = Math.max(0, mrpPrice - offerPrice);
  const pct = mrpPrice > 0 ? Math.round((savingsNum / mrpPrice) * 100) : 0;

  return {
    id: base?.id ?? `pkg-${doc.code.toLowerCase()}`,
    code: doc.code,
    badge: doc.topPillLabel ?? base?.badge ?? 'Breast Screening',
    title: doc.title,
    modality: doc.subtitle ?? base?.modality ?? '3D DBT / Ultrasound',
    duration: doc.tat ?? base?.duration ?? '20 Mins',
    price: `₹${formatBreastINR(offerPrice)}`,
    offerPrice,
    mrp: `₹${formatBreastINR(mrpPrice)}`,
    mrpPrice,
    savings: `₹${formatBreastINR(savingsNum)}`,
    savingsPercent: pct,
    discountBadge: doc.discountLabel || (pct > 0 ? `${pct}% OFF` : base?.discountBadge ?? ''),
    idealFor: doc.recommendedFor ?? base?.idealFor ?? '',
    includes: nonEmpty(doc.parameters?.map((p) => p.detail)) ?? base?.includes ?? [],
    imageUrl: mediaUrl(doc.image, doc.imageUrl) ?? base?.imageUrl ?? '',
    imageAlt: doc.imageAlt ?? base?.imageAlt ?? doc.title,
    bookingName: base?.bookingName ?? doc.title,
    mode: base?.mode ?? 'screening',
  };
}

function mergePage(
  doc: PayloadBreastPage | null,
  base: BreastPageContent,
): BreastPageContent {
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
          caption: pi?.caption || base.primaryImage.caption,
          width: pi?.width ?? base.primaryImage.width,
          height: pi?.height ?? base.primaryImage.height,
        }
      : base.primaryImage,
    featuredPackageCodes: textRows(doc.featuredPanelCodes) ?? base.featuredPackageCodes,
    whoShouldBook: textRows(doc.whoShouldBook) ?? base.whoShouldBook,
    sections: nonEmpty(doc.sections?.filter((s) => s?.heading && s?.body)) ?? base.sections,
    faqs: nonEmpty(doc.faqs?.filter((f) => f?.question && f?.answer)) ?? base.faqs,
    relatedSlugs: textRows(doc.relatedSlugs) ?? base.relatedSlugs,
    lastReviewed: doc.lastReviewed?.slice(0, 10) || base.lastReviewed,
  };
}

function mergeTrust(doc: PayloadBreastTrust | null): BreastTrustContent {
  const base = STATIC_BREAST_TRUST_CONTENT;
  if (!doc) return base;
  return {
    ...base,
    googleRating: {
      ...base.googleRating,
      ...Object.fromEntries(
        Object.entries(doc.googleRating ?? {}).filter(([, v]) => v != null && v !== ''),
      ),
    },
    infrastructure:
      nonEmpty(doc.infrastructure)?.map((item, i) => ({
        step: base.infrastructure[i]?.step ?? `0${i + 1}`,
        tag: item.tag ?? base.infrastructure[i]?.tag ?? 'Women’s Suite',
        title: item.title,
        subtitle: item.subtitle ?? base.infrastructure[i]?.subtitle ?? '',
        image: mediaUrl(item.image, item.imageUrl) ?? base.infrastructure[i]?.image ?? '',
      })) ?? base.infrastructure,
    doctors:
      nonEmpty(doc.doctors)?.map((d, i) => ({
        id: base.doctors[i]?.id ?? `doc-${i}`,
        name: d.name,
        role: d.roleTitle ?? base.doctors[i]?.role ?? 'Senior Female MD Specialist',
        degrees: d.degrees ?? base.doctors[i]?.degrees ?? '',
        registration: d.registration ?? base.doctors[i]?.registration ?? '',
        experience: base.doctors[i]?.experience ?? 'Senior Specialist',
        locationBadge: base.doctors[i]?.locationBadge ?? 'Female Lead • Kharghar',
        quote: base.doctors[i]?.quote ?? '',
        bio: d.bio ?? base.doctors[i]?.bio ?? '',
        focus: textRows(d.focus) ?? base.doctors[i]?.focus ?? [],
        image: mediaUrl(d.image, d.imageUrl) ?? base.doctors[i]?.image ?? '',
      })) ?? base.doctors,
    certificates:
      nonEmpty(doc.certificates)?.map((c, i) => ({
        id: c.certId || `cert-${i}`,
        name: c.name,
        authority: c.authority ?? '',
        logo: mediaUrl(c.logo, c.logoUrl) ?? '',
        certImage: mediaUrl(c.certImage, c.certImageUrl) ?? '',
        desc: c.desc ?? '',
      })) ?? base.certificates,
    awards:
      nonEmpty(doc.awards)?.map((a, i) => ({
        id: a.awardId || `award-${i}`,
        title: a.title,
        category: a.category ?? '',
        year: a.year ?? '',
        organization: a.organization ?? '',
        description: a.description ?? '',
        image: mediaUrl(a.image, a.imageUrl) ?? '',
        badgeLabel: a.badgeLabel ?? '',
        accentGlow: a.accentGlow ?? '#be185d',
      })) ?? base.awards,
    testimonials:
      nonEmpty(doc.testimonials)?.map((t, i) => ({
        id: i + 1,
        name: t.name,
        service: t.service ?? '',
        quote: t.quote,
        image: mediaUrl(t.image, t.imageUrl) ?? '',
        rating: Math.min(5, Math.max(1, t.rating ?? 5)),
      })) ?? base.testimonials,
  };
}

const fetchPackages = unstable_cache(
  async (): Promise<{ packages: BreastCarePackage[]; source: 'payload' | 'static' }> => {
    try {
      const res = await payloadFind(
        'breast-packages',
        {
          where: { isActive: { not_equals: false } },
          limit: 50,
          sort: 'sortOrder',
          depth: 1,
        },
        REVALIDATE_SECONDS,
      );
      const docs = res?.docs ?? [];
      if (docs.length === 0) {
        return { packages: BREAST_CARE_PACKAGES, source: 'static' };
      }
      const staticByCode = new Map(BREAST_CARE_PACKAGES.map((p) => [p.code, p]));
      const mapped = docs
        .map((d) => mapPanel(d, staticByCode.get(d.code)))
        .filter((p): p is BreastCarePackage => Boolean(p && p.imageUrl));
      return mapped.length
        ? { packages: mapped, source: 'payload' }
        : { packages: BREAST_CARE_PACKAGES, source: 'static' };
    } catch (err) {
      console.warn('[breast-imaging] Payload packages fetch failed, using static fallback:', err);
      return { packages: BREAST_CARE_PACKAGES, source: 'static' };
    }
  },
  ['breast-packages'],
  { tags: [CACHE_TAGS.breastImaging], revalidate: REVALIDATE_SECONDS },
);

const fetchTrust = unstable_cache(
  async (): Promise<{ trust: BreastTrustContent; source: 'payload' | 'static' }> => {
    try {
      const doc = await payloadFindGlobal('breast-trust', 1, REVALIDATE_SECONDS);
      return doc
        ? { trust: mergeTrust(doc), source: 'payload' }
        : { trust: STATIC_BREAST_TRUST_CONTENT, source: 'static' };
    } catch (err) {
      console.warn('[breast-imaging] Payload trust fetch failed, using static fallback:', err);
      return { trust: STATIC_BREAST_TRUST_CONTENT, source: 'static' };
    }
  },
  ['breast-trust'],
  { tags: [CACHE_TAGS.breastImaging], revalidate: REVALIDATE_SECONDS },
);

const fetchPageDoc = (slug: string) =>
  unstable_cache(
    async (): Promise<PayloadBreastPage | null> => {
      try {
        return await payloadFindBySlug('breast-pages', slug, 1, REVALIDATE_SECONDS);
      } catch (err) {
        console.warn(`[breast-imaging] Payload page fetch failed for ${slug}, using static fallback:`, err);
        return null;
      }
    },
    ['breast-page', slug],
    {
      tags: [CACHE_TAGS.service(slug), CACHE_TAGS.breastImaging, CACHE_TAGS.breastSilo],
      revalidate: REVALIDATE_SECONDS,
    },
  )();

const getBaseBreastPageData = cache(
  async (routeSlug: string): Promise<BreastPageData | null> => {
    const canonicalSlug = resolveCanonicalBreastPillarSlug(routeSlug);
    if (!canonicalSlug) return null;
    const base = getBreastPageBySlug(canonicalSlug);
    if (!base) return null;

    const [{ packages, source: packagesSource }, { trust, source: trustSource }, pageDoc] =
      await Promise.all([fetchPackages(), fetchTrust(), fetchPageDoc(canonicalSlug)]);

    const page = mergePage(pageDoc, base);
    const orderedPackages = orderBreastPackagesForPage(packages, page.featuredPackageCodes);

    return {
      routeSlug: canonicalSlug,
      page,
      packages: orderedPackages,
      services: ALL_BREAST_SERVICES,
      trust,
      source: {
        page: pageDoc ? 'payload' : 'static',
        packages: packagesSource,
        trust: trustSource,
      },
    };
  },
);

export async function getBreastPageData(
  routeSlug: string,
  locationContext?: BreastLocationContext,
): Promise<BreastPageData | null> {
  const base = await getBaseBreastPageData(routeSlug);
  if (!base) return null;
  return locationContext ? localizeBreastPageData(base, locationContext) : base;
}
