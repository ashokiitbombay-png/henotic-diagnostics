import 'server-only';
import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { payloadFind, payloadFindBySlug, payloadFindGlobal } from '@/lib/payload/client';
import { CACHE_TAGS } from '@/lib/cache/tags';
import type {
  PayloadMediaUpload,
  PayloadMriPage,
  PayloadMriScan,
  PayloadMriTrust,
  PayloadTextRow,
} from '@/types/payload';
import {
  MRI_SCAN_CATALOG,
  STATIC_MRI_TRUST_CONTENT,
  getMriPageBySlug,
  localizeMriPageData,
  resolveCanonicalMriPillarSlug,
  type MriCategoryKey,
  type MriLocationContext,
  type MriPageContent,
  type MriPageData,
  type MriProtocolKind,
  type MriScanCatalogItem,
  type MriTrustContent,
} from '@/config/mri-services';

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

function mapScanDoc(doc: PayloadMriScan): MriScanCatalogItem | null {
  const price = doc.pricing?.sellingPrice;
  if (!doc.title || typeof price !== 'number' || price <= 0) return null;
  const validCategories: MriCategoryKey[] = ['Brain & Head', 'Spine', 'Joints', 'Abdomen & Pelvis'];
  const validProtocols: MriProtocolKind[] = ['Plain', 'Contrast', 'Protocol', 'Screening', 'Add-On'];
  const category = validCategories.includes(doc.category as MriCategoryKey)
    ? (doc.category as MriCategoryKey)
    : 'Brain & Head';
  const protocol = validProtocols.includes(doc.protocol as MriProtocolKind)
    ? (doc.protocol as MriProtocolKind)
    : 'Plain';
  return {
    name: doc.title,
    category,
    protocol,
    price,
    detail: doc.subtitle || doc.recommendedFor || `${category} MRI examination`,
    featured: Boolean(doc.popular),
    searchTerms: doc.shortTag || undefined,
  };
}

function mergePage(doc: PayloadMriPage | null, base: MriPageContent): MriPageContent {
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
    whoShouldBook: textRows(doc.whoShouldBook) ?? base.whoShouldBook,
    sections: nonEmpty(doc.sections?.filter((s) => s?.heading && s?.body)) ?? base.sections,
    faqs: nonEmpty(doc.faqs?.filter((f) => f?.question && f?.answer)) ?? base.faqs,
    relatedSlugs: textRows(doc.relatedSlugs) ?? base.relatedSlugs,
    lastReviewed: doc.lastReviewed?.slice(0, 10) || base.lastReviewed,
  };
}

function mergeTrust(doc: PayloadMriTrust | null): MriTrustContent {
  const base = STATIC_MRI_TRUST_CONTENT;
  if (!doc) return base;
  return {
    ...base,
    googleRating: {
      ...base.googleRating,
      ...Object.fromEntries(
        Object.entries(doc.googleRating ?? {}).filter(([, v]) => v != null && v !== ''),
      ),
    },
    facilityGallery:
      nonEmpty(doc.infrastructure)?.map((item, i) => ({
        title: item.title,
        subtitle: item.subtitle ?? base.facilityGallery[i]?.subtitle ?? '',
        tag: item.tag ?? base.facilityGallery[i]?.tag ?? 'MRI Suite',
        badge: base.facilityGallery[i]?.badge ?? 'Wide-Bore 3.0T Suite',
        barColor: base.facilityGallery[i]?.barColor ?? 'bg-[#0F4C81]',
        badgeClass:
          base.facilityGallery[i]?.badgeClass ??
          'border-blue-200/80 bg-[#F1F6FC] text-[#0F4C81]',
        image: mediaUrl(item.image, item.imageUrl) ?? base.facilityGallery[i]?.image ?? '',
        alt: item.title || base.facilityGallery[i]?.alt || 'MRI suite at Henotic Diagnostics',
        objectPosition: base.facilityGallery[i]?.objectPosition ?? 'object-center',
      })) ?? base.facilityGallery,
    leaders:
      nonEmpty(doc.doctors)?.map((d, i) => ({
        name: d.name,
        degrees: d.degrees ?? base.leaders[i]?.degrees ?? '',
        registration: d.registration ?? base.leaders[i]?.registration ?? '',
        bio: d.bio ?? base.leaders[i]?.bio ?? '',
        focus: textRows(d.focus) ?? base.leaders[i]?.focus ?? [],
        image: mediaUrl(d.image, d.imageUrl) ?? base.leaders[i]?.image ?? '',
      })) ?? base.leaders,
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
      })) ?? base.awards,
  };
}

const fetchCatalog = unstable_cache(
  async (): Promise<{ catalog: MriScanCatalogItem[]; source: 'payload' | 'static' }> => {
    try {
      const res = await payloadFind(
        'mri-scans',
        {
          where: { isActive: { not_equals: false } },
          limit: 120,
          sort: 'sortOrder',
          depth: 1,
        },
        REVALIDATE_SECONDS,
      );
      const docs = res?.docs ?? [];
      if (docs.length === 0) {
        return { catalog: MRI_SCAN_CATALOG, source: 'static' };
      }
      const mapped = docs.map(mapScanDoc).filter((x): x is MriScanCatalogItem => Boolean(x));
      return mapped.length >= 20
        ? { catalog: mapped, source: 'payload' }
        : { catalog: MRI_SCAN_CATALOG, source: 'static' };
    } catch (err) {
      console.warn('[mri-services] Payload catalog fetch failed, using static fallback:', err);
      return { catalog: MRI_SCAN_CATALOG, source: 'static' };
    }
  },
  ['mri-scans'],
  { tags: [CACHE_TAGS.mriPages, CACHE_TAGS.mriSilo], revalidate: REVALIDATE_SECONDS },
);

const fetchTrust = unstable_cache(
  async (): Promise<{ trust: MriTrustContent; source: 'payload' | 'static' }> => {
    try {
      const doc = await payloadFindGlobal('mri-trust', 1, REVALIDATE_SECONDS);
      return doc
        ? { trust: mergeTrust(doc), source: 'payload' }
        : { trust: STATIC_MRI_TRUST_CONTENT, source: 'static' };
    } catch (err) {
      console.warn('[mri-services] Payload trust fetch failed, using static fallback:', err);
      return { trust: STATIC_MRI_TRUST_CONTENT, source: 'static' };
    }
  },
  ['mri-trust'],
  { tags: [CACHE_TAGS.mriTrust, CACHE_TAGS.mriSilo], revalidate: REVALIDATE_SECONDS },
);

const fetchPageDoc = (slug: string) =>
  unstable_cache(
    async (): Promise<PayloadMriPage | null> => {
      try {
        return await payloadFindBySlug('mri-pages', slug, 1, REVALIDATE_SECONDS);
      } catch (err) {
        console.warn(`[mri-services] Payload page fetch failed for ${slug}, using static fallback:`, err);
        return null;
      }
    },
    ['mri-page', slug],
    {
      tags: [CACHE_TAGS.mriPage(slug), CACHE_TAGS.mriPages, CACHE_TAGS.mriSilo],
      revalidate: REVALIDATE_SECONDS,
    },
  )();

const getBaseMriPageData = cache(async (routeSlug: string): Promise<MriPageData | null> => {
  const canonicalSlug = resolveCanonicalMriPillarSlug(routeSlug);
  if (!canonicalSlug) return null;
  const base = getMriPageBySlug(canonicalSlug);
  if (!base) return null;

  const [{ catalog, source: catalogSource }, { trust, source: trustSource }, pageDoc] =
    await Promise.all([fetchCatalog(), fetchTrust(), fetchPageDoc(canonicalSlug)]);

  return {
    routeSlug: canonicalSlug,
    page: mergePage(pageDoc, base),
    catalog,
    trust,
    source: {
      page: pageDoc ? 'payload' : 'static',
      catalog: catalogSource,
      trust: trustSource,
    },
  };
});

export async function getMriPageData(
  routeSlug: string,
  locationContext?: MriLocationContext,
): Promise<MriPageData | null> {
  const base = await getBaseMriPageData(routeSlug);
  if (!base) return null;
  return locationContext ? localizeMriPageData(base, locationContext) : base;
}

export async function getMriCategoryHubData() {
  const [{ catalog, source: catalogSource }, { trust, source: trustSource }] = await Promise.all([
    fetchCatalog(),
    fetchTrust(),
  ]);
  return { catalog, trust, source: { catalog: catalogSource, trust: trustSource } };
}
