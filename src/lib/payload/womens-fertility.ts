import 'server-only';
import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { payloadFind, payloadFindBySlug, payloadFindGlobal } from '@/lib/payload/client';
import { CACHE_TAGS } from '@/lib/cache/tags';
import type {
  PayloadFertilityPage,
  PayloadFertilityPanel,
  PayloadFertilityTrust,
  PayloadMediaUpload,
  PayloadTextRow,
} from '@/types/payload';
import {
  ALL_FERTILITY_SERVICES,
  FERTILITY_CARE_PACKAGES,
  STATIC_FERTILITY_TRUST_CONTENT,
  formatFertilityINR,
  getFertilityPageBySlug,
  localizeFertilityPageData,
  orderFertilityPackagesForPage,
  resolveCanonicalFertilityPillarSlug,
  type FertilityCarePackage,
  type FertilityLocationContext,
  type FertilityPageContent,
  type FertilityPageData,
  type FertilityTrustContent,
} from '@/config/womens-fertility';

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
  doc: PayloadFertilityPanel,
  base?: FertilityCarePackage,
): FertilityCarePackage | null {
  const mrpPrice = doc.pricing?.mrp ?? base?.mrpPrice;
  const offerPrice = doc.pricing?.sellingPrice ?? base?.offerPrice;
  if (!doc.code || !doc.title || mrpPrice == null || offerPrice == null) return base ?? null;
  const savingsNum = Math.max(0, mrpPrice - offerPrice);
  const pct = mrpPrice > 0 ? Math.round((savingsNum / mrpPrice) * 100) : 0;

  return {
    id: base?.id ?? `pkg-${doc.code.toLowerCase()}`,
    code: doc.code,
    badge: doc.topPillLabel ?? base?.badge ?? "Women's Fertility",
    title: doc.title,
    method: doc.subtitle ?? base?.method ?? 'TVS Ultrasound + Doppler',
    window: doc.tat ?? base?.window ?? 'Cycle Timed',
    price: `₹${formatFertilityINR(offerPrice)}`,
    offerPrice,
    mrp: `₹${formatFertilityINR(mrpPrice)}`,
    mrpPrice,
    savings: `Save ₹${formatFertilityINR(savingsNum)}`,
    savingsPercent: pct,
    discountBadge: doc.discountLabel || (pct > 0 ? `${pct}% OFF` : base?.discountBadge ?? ''),
    idealFor: doc.recommendedFor ?? base?.idealFor ?? '',
    includes: nonEmpty(doc.parameters?.map((p) => p.detail)) ?? base?.includes ?? [],
    imageUrl: mediaUrl(doc.image, doc.imageUrl) ?? base?.imageUrl ?? '',
    imageAlt: doc.imageAlt ?? base?.imageAlt ?? doc.title,
    bookingName: base?.bookingName ?? doc.title,
    mode: base?.mode ?? 'single',
  };
}

function mergePage(
  doc: PayloadFertilityPage | null,
  base: FertilityPageContent,
): FertilityPageContent {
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

function mergeTrust(doc: PayloadFertilityTrust | null): FertilityTrustContent {
  const base = STATIC_FERTILITY_TRUST_CONTENT;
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
        tag: item.tag ?? base.infrastructure[i]?.tag ?? 'Fertility Suite',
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
        accentGlow: a.accentGlow ?? '#115e59',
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
  async (): Promise<{ packages: FertilityCarePackage[]; source: 'payload' | 'static' }> => {
    try {
      const res = await payloadFind(
        'fertility-packages',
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
        return { packages: FERTILITY_CARE_PACKAGES, source: 'static' };
      }
      const staticByCode = new Map(FERTILITY_CARE_PACKAGES.map((p) => [p.code, p]));
      const mapped = docs
        .map((d) => mapPanel(d, staticByCode.get(d.code)))
        .filter((p): p is FertilityCarePackage => Boolean(p && p.imageUrl));
      return mapped.length
        ? { packages: mapped, source: 'payload' }
        : { packages: FERTILITY_CARE_PACKAGES, source: 'static' };
    } catch (err) {
      console.warn('[womens-fertility] Payload packages fetch failed, using static fallback:', err);
      return { packages: FERTILITY_CARE_PACKAGES, source: 'static' };
    }
  },
  ['fertility-packages'],
  { tags: [CACHE_TAGS.fertilityServices], revalidate: REVALIDATE_SECONDS },
);

const fetchTrust = unstable_cache(
  async (): Promise<{ trust: FertilityTrustContent; source: 'payload' | 'static' }> => {
    try {
      const doc = await payloadFindGlobal('fertility-trust', 1, REVALIDATE_SECONDS);
      return doc
        ? { trust: mergeTrust(doc), source: 'payload' }
        : { trust: STATIC_FERTILITY_TRUST_CONTENT, source: 'static' };
    } catch (err) {
      console.warn('[womens-fertility] Payload trust fetch failed, using static fallback:', err);
      return { trust: STATIC_FERTILITY_TRUST_CONTENT, source: 'static' };
    }
  },
  ['fertility-trust'],
  { tags: [CACHE_TAGS.fertilityServices], revalidate: REVALIDATE_SECONDS },
);

const fetchPageDoc = (slug: string) =>
  unstable_cache(
    async (): Promise<PayloadFertilityPage | null> => {
      try {
        return await payloadFindBySlug('fertility-pages', slug, 1, REVALIDATE_SECONDS);
      } catch (err) {
        console.warn(`[womens-fertility] Payload page fetch failed for ${slug}, using static fallback:`, err);
        return null;
      }
    },
    ['fertility-page', slug],
    {
      tags: [CACHE_TAGS.service(slug), CACHE_TAGS.fertilityServices, CACHE_TAGS.fertilitySilo],
      revalidate: REVALIDATE_SECONDS,
    },
  )();

const getBaseFertilityPageData = cache(
  async (routeSlug: string): Promise<FertilityPageData | null> => {
    const canonicalSlug = resolveCanonicalFertilityPillarSlug(routeSlug);
    if (!canonicalSlug) return null;
    const base = getFertilityPageBySlug(canonicalSlug);
    if (!base) return null;

    const [{ packages, source: packagesSource }, { trust, source: trustSource }, pageDoc] =
      await Promise.all([fetchPackages(), fetchTrust(), fetchPageDoc(canonicalSlug)]);

    const page = mergePage(pageDoc, base);
    const orderedPackages = orderFertilityPackagesForPage(packages, page.featuredPackageCodes);

    return {
      routeSlug: canonicalSlug,
      page,
      packages: orderedPackages,
      services: ALL_FERTILITY_SERVICES,
      trust,
      source: {
        page: pageDoc ? 'payload' : 'static',
        packages: packagesSource,
        trust: trustSource,
      },
    };
  },
);

export async function getFertilityPageData(
  routeSlug: string,
  locationContext?: FertilityLocationContext,
): Promise<FertilityPageData | null> {
  const base = await getBaseFertilityPageData(routeSlug);
  if (!base) return null;
  return locationContext ? localizeFertilityPageData(base, locationContext) : base;
}
