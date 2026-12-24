import 'server-only';
import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { payloadFind, payloadFindBySlug, payloadFindGlobal } from '@/lib/payload/client';
import { CACHE_TAGS } from '@/lib/cache/tags';
import type {
  PayloadDiagnosticPage,
  PayloadDiagnosticPanel,
  PayloadDiagnosticTrust,
  PayloadMediaUpload,
  PayloadTextRow,
} from '@/types/payload';
import {
  ALL_DIAGNOSTIC_SERVICES,
  FEATURED_DIAGNOSTIC_PACKAGES,
  STATIC_DIAGNOSTIC_TRUST_CONTENT,
  formatDiagnosticINR,
  getDiagnosticPageBySlug,
  localizeDiagnosticPageData,
  orderDiagnosticPackagesForPage,
  resolveCanonicalDiagnosticPillarSlug,
  type DiagnosticFeaturedPackage,
  type DiagnosticLocationContext,
  type DiagnosticPageContent,
  type DiagnosticPageData,
  type DiagnosticTrustContent,
} from '@/config/diagnostic-center';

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
  doc: PayloadDiagnosticPanel,
  base?: DiagnosticFeaturedPackage,
): DiagnosticFeaturedPackage | null {
  const mrpPrice = doc.pricing?.mrp ?? base?.mrpPrice;
  const offerPrice = doc.pricing?.sellingPrice ?? base?.offerPrice;
  if (!doc.code || !doc.title || mrpPrice == null || offerPrice == null) return base ?? null;
  const savingsNum = Math.max(0, mrpPrice - offerPrice);
  const pct = mrpPrice > 0 ? Math.round((savingsNum / mrpPrice) * 100) : 0;

  return {
    id: base?.id ?? `pkg-${doc.code.toLowerCase()}`,
    code: doc.code,
    topPillLabel: doc.topPillLabel ?? base?.topPillLabel ?? 'Diagnostic Package',
    title: doc.title,
    subtitle: doc.subtitle ?? base?.subtitle ?? '',
    price: formatDiagnosticINR(offerPrice),
    offerPrice,
    mrp: formatDiagnosticINR(mrpPrice),
    mrpPrice,
    savings: formatDiagnosticINR(savingsNum),
    savingsPercent: pct,
    discountBadge: doc.discountLabel || (pct > 0 ? `${pct}% OFF` : base?.discountBadge ?? ''),
    tat: doc.tat ?? base?.tat ?? 'Same-Day Report',
    popular: base?.popular ?? false,
    tags: textRows(doc.tags) ?? base?.tags ?? [],
    imageUrl: mediaUrl(doc.image, doc.imageUrl) ?? base?.imageUrl ?? '',
    imageAlt: doc.imageAlt ?? base?.imageAlt ?? doc.title,
    highlights:
      nonEmpty(doc.parameters?.map((p) => p.detail)) ?? base?.highlights ?? [],
    bookingName: base?.bookingName ?? doc.title,
    visitMode: base?.visitMode ?? 'walkin',
  };
}

function mergePage(
  doc: PayloadDiagnosticPage | null,
  base: DiagnosticPageContent,
): DiagnosticPageContent {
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

function mergeTrust(doc: PayloadDiagnosticTrust | null): DiagnosticTrustContent {
  const base = STATIC_DIAGNOSTIC_TRUST_CONTENT;
  if (!doc) return base;
  return {
    ...base,
    googleRating: {
      ...base.googleRating,
      ...Object.fromEntries(
        Object.entries(doc.googleRating ?? {}).filter(([, v]) => v != null && v !== ''),
      ),
    },
    doctors:
      nonEmpty(doc.doctors)?.map((d, i) => ({
        id: base.doctors[i]?.id ?? `doc-${i}`,
        name: d.name,
        role: d.roleTitle ?? base.doctors[i]?.role ?? 'Senior Consultant',
        degrees: d.degrees ?? base.doctors[i]?.degrees ?? '',
        registration: d.registration ?? base.doctors[i]?.registration ?? '',
        experience: base.doctors[i]?.experience ?? 'Senior Specialist',
        locationBadge: base.doctors[i]?.locationBadge ?? 'Kharghar & Navi Mumbai',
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
        accentGlow: a.accentGlow ?? '#047857',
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
  async (): Promise<{ packages: DiagnosticFeaturedPackage[]; source: 'payload' | 'static' }> => {
    try {
      const res = await payloadFind(
        'diagnostic-panels',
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
        return { packages: FEATURED_DIAGNOSTIC_PACKAGES, source: 'static' };
      }
      const staticByCode = new Map(FEATURED_DIAGNOSTIC_PACKAGES.map((p) => [p.code, p]));
      const mapped = docs
        .map((d) => mapPanel(d, staticByCode.get(d.code)))
        .filter((p): p is DiagnosticFeaturedPackage => Boolean(p && p.imageUrl));
      return mapped.length
        ? { packages: mapped, source: 'payload' }
        : { packages: FEATURED_DIAGNOSTIC_PACKAGES, source: 'static' };
    } catch (err) {
      console.warn('[diagnostic-services] Payload packages fetch failed, using static fallback:', err);
      return { packages: FEATURED_DIAGNOSTIC_PACKAGES, source: 'static' };
    }
  },
  ['diagnostic-packages'],
  { tags: [CACHE_TAGS.diagnosticServices], revalidate: REVALIDATE_SECONDS },
);

const fetchTrust = unstable_cache(
  async (): Promise<{ trust: DiagnosticTrustContent; source: 'payload' | 'static' }> => {
    try {
      const doc = await payloadFindGlobal('diagnostic-trust', 1, REVALIDATE_SECONDS);
      return doc
        ? { trust: mergeTrust(doc), source: 'payload' }
        : { trust: STATIC_DIAGNOSTIC_TRUST_CONTENT, source: 'static' };
    } catch (err) {
      console.warn('[diagnostic-services] Payload trust fetch failed, using static fallback:', err);
      return { trust: STATIC_DIAGNOSTIC_TRUST_CONTENT, source: 'static' };
    }
  },
  ['diagnostic-trust'],
  { tags: [CACHE_TAGS.diagnosticServices], revalidate: REVALIDATE_SECONDS },
);

const fetchPageDoc = (slug: string) =>
  unstable_cache(
    async (): Promise<PayloadDiagnosticPage | null> => {
      try {
        return await payloadFindBySlug('diagnostic-pages', slug, 1, REVALIDATE_SECONDS);
      } catch (err) {
        console.warn(`[diagnostic-services] Payload page fetch failed for ${slug}, using static fallback:`, err);
        return null;
      }
    },
    ['diagnostic-page', slug],
    {
      tags: [CACHE_TAGS.service(slug), CACHE_TAGS.diagnosticServices, CACHE_TAGS.diagnosticSilo],
      revalidate: REVALIDATE_SECONDS,
    },
  )();

const getBaseDiagnosticPageData = cache(
  async (routeSlug: string): Promise<DiagnosticPageData | null> => {
    const canonicalSlug = resolveCanonicalDiagnosticPillarSlug(routeSlug);
    if (!canonicalSlug) return null;
    const base = getDiagnosticPageBySlug(canonicalSlug);
    if (!base) return null;

    const [{ packages, source: packagesSource }, { trust, source: trustSource }, pageDoc] =
      await Promise.all([fetchPackages(), fetchTrust(), fetchPageDoc(canonicalSlug)]);

    const page = mergePage(pageDoc, base);
    const orderedPackages = orderDiagnosticPackagesForPage(packages, page.featuredPackageCodes);

    return {
      routeSlug: canonicalSlug,
      page,
      packages: orderedPackages,
      services: ALL_DIAGNOSTIC_SERVICES,
      trust,
      source: {
        page: pageDoc ? 'payload' : 'static',
        packages: packagesSource,
        trust: trustSource,
      },
    };
  },
);

export async function getDiagnosticPageData(
  routeSlug: string,
  locationContext?: DiagnosticLocationContext,
): Promise<DiagnosticPageData | null> {
  const base = await getBaseDiagnosticPageData(routeSlug);
  if (!base) return null;
  return locationContext ? localizeDiagnosticPageData(base, locationContext) : base;
}
