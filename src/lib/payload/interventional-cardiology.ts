import 'server-only';
import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { payloadFind, payloadFindBySlug, payloadFindGlobal } from '@/lib/payload/client';
import { CACHE_TAGS } from '@/lib/cache/tags';
import type {
  PayloadInterventionalPage,
  PayloadInterventionalProcedure,
  PayloadInterventionalTrust,
  PayloadMediaUpload,
  PayloadTextRow,
} from '@/types/payload';
import {
  INTERVENTIONAL_CARDIOLOGY_CATALOG,
  STATIC_INTERVENTIONAL_TRUST_CONTENT,
  getInterventionalGuideBySlug as getStaticInterventionalGuideBySlug,
  getInterventionalPageBySlug,
  localizeInterventionalPageData,
  resolveCanonicalInterventionalPillarSlug,
  type InterventionalAccessKind,
  type InterventionalCardiologyCategoryKey,
  type InterventionalCatalogItem,
  type InterventionalGuideContent,
  type InterventionalLocationContext,
  type InterventionalPageContent,
  type InterventionalPageData,
  type InterventionalTrustContent,
} from '@/config/interventional-cardiology';

const REVALIDATE_SECONDS = 86400;

const VALID_CATEGORIES: InterventionalCardiologyCategoryKey[] = [
  'Coronary Angioplasty & Complex PCI',
  'Coronary Angiography, FFR & IVUS/OCT',
  'Structural Heart & Device Closures',
  'Valvuloplasty & Mechanical Support',
];

const VALID_ACCESS_KINDS: InterventionalAccessKind[] = [
  'Transradial (Wrist)',
  'Transfemoral (Groin)',
  'Physiology / IVUS-OCT',
  'PCI & Complex Atherectomy',
  'Structural & Valve',
  'Mechanical Support / STAT',
];

const STATIC_BY_SLUG = new Map(INTERVENTIONAL_CARDIOLOGY_CATALOG.map((item) => [item.slug, item]));
const STATIC_BY_SRNO = new Map(INTERVENTIONAL_CARDIOLOGY_CATALOG.map((item) => [item.srNo, item]));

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

function mapProcedureDoc(
  doc: PayloadInterventionalProcedure,
  idx: number,
): InterventionalCatalogItem | null {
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

  const category = VALID_CATEGORIES.includes(doc.category as InterventionalCardiologyCategoryKey)
    ? (doc.category as InterventionalCardiologyCategoryKey)
    : (fallback?.category ?? 'Coronary Angioplasty & Complex PCI');

  const accessKind = VALID_ACCESS_KINDS.includes(doc.accessKind as InterventionalAccessKind)
    ? (doc.accessKind as InterventionalAccessKind)
    : (fallback?.accessKind ?? 'PCI & Complex Atherectomy');

  const slug = doc.slug?.trim() || fallback?.slug;
  if (!slug) return null;

  return {
    srNo,
    slug,
    name: doc.title,
    shortLabel: doc.shortLabel || fallback?.shortLabel || doc.title,
    category,
    accessKind,
    fastingRequired:
      typeof doc.fastingRequired === 'boolean'
        ? doc.fastingRequired
        : (fallback?.fastingRequired ?? true),
    contrastRequired:
      typeof doc.contrastRequired === 'boolean'
        ? doc.contrastRequired
        : (fallback?.contrastRequired ?? true),
    mrp,
    price,
    savings,
    discountPct,
    cathWindow: doc.cathWindow || fallback?.cathWindow || '45–75 min lab',
    recoveryWindow: doc.recoveryWindow || fallback?.recoveryWindow || '24–48 hr CCU',
    detail: doc.subtitle || fallback?.detail || `${category} procedure`,
    searchTerms: doc.shortTag || fallback?.searchTerms,
    featured: typeof doc.popular === 'boolean' ? doc.popular : fallback?.featured,
  };
}

function mergePage(
  doc: PayloadInterventionalPage | null,
  base: InterventionalPageContent,
): InterventionalPageContent {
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

function mergeTrust(doc: PayloadInterventionalTrust | null): InterventionalTrustContent {
  const base = STATIC_INTERVENTIONAL_TRUST_CONTENT;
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
        tag: item.tag ?? base.facilityGallery[i]?.tag ?? 'Cath Lab Suite',
        zone: base.facilityGallery[i]?.zone ?? 'Interventional Suite',
        highlight: base.facilityGallery[i]?.highlight ?? 'Digital Flat-Panel Lab',
        accentBarClass: base.facilityGallery[i]?.accentBarClass ?? 'bg-[#0F4C81]',
        durationTag: base.facilityGallery[i]?.durationTag ?? '24×7 Ready',
        image: mediaUrl(item.image, item.imageUrl) ?? base.facilityGallery[i]?.image ?? '',
        alt:
          item.title ||
          base.facilityGallery[i]?.alt ||
          'Interventional cardiology cath lab at Henotic Diagnostics',
        objectPosition: base.facilityGallery[i]?.objectPosition ?? 'object-center',
      })) ?? base.facilityGallery,
    leaders:
      nonEmpty(doc.doctors)?.map((d, i) => ({
        name: d.name,
        role: base.leaders[i]?.role ?? 'Senior Consultant — Interventional Cardiology',
        tenureBadge: base.leaders[i]?.tenureBadge ?? 'Board-Certified',
        governancePillar: base.leaders[i]?.governancePillar ?? 'Heart-Team Governance',
        accentBarClass: base.leaders[i]?.accentBarClass ?? 'bg-[#0F4C81]',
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
        accentBarClass: base.certificates[i]?.accentBarClass ?? 'bg-[#0F4C81]',
        badgeToneClass:
          base.certificates[i]?.badgeToneClass ??
          'border-blue-200 bg-blue-50 text-blue-800',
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
        badgeLabel: base.awards[i]?.badgeLabel ?? a.category ?? 'Clinical Excellence',
        accentGlow: base.awards[i]?.accentGlow ?? 'from-blue-500/20 to-indigo-500/10',
      })) ?? base.awards,
  };
}

const getCachedCatalog = unstable_cache(
  async (): Promise<{ catalog: InterventionalCatalogItem[]; source: 'payload' | 'static' }> => {
    try {
      const res = await payloadFind(
        'interventional-cardiology-procedures',
        {
          where: { isActive: { not_equals: false } },
          limit: 60,
          sort: 'sortOrder',
          depth: 1,
        },
        REVALIDATE_SECONDS,
      );
      const docs = res?.docs ?? [];
      if (docs.length === 0) {
        return { catalog: INTERVENTIONAL_CARDIOLOGY_CATALOG, source: 'static' };
      }
      const mapped = docs
        .map((d, i) => mapProcedureDoc(d, i))
        .filter((x): x is InterventionalCatalogItem => Boolean(x));
      return mapped.length >= 20
        ? { catalog: mapped, source: 'payload' }
        : { catalog: INTERVENTIONAL_CARDIOLOGY_CATALOG, source: 'static' };
    } catch (err) {
      console.warn(
        '[interventional-cardiology] Payload catalog fetch failed, using static fallback:',
        err,
      );
      return { catalog: INTERVENTIONAL_CARDIOLOGY_CATALOG, source: 'static' };
    }
  },
  ['interventional-cardiology-catalog-v2'],
  {
    revalidate: REVALIDATE_SECONDS,
    tags: [CACHE_TAGS.interventionalCardiology, CACHE_TAGS.interventionalCardiologySilo],
  },
);

const getCachedTrust = unstable_cache(
  async (): Promise<{ trust: InterventionalTrustContent; source: 'payload' | 'static' }> => {
    try {
      const doc = await payloadFindGlobal(
        'interventional-cardiology-trust',
        1,
        REVALIDATE_SECONDS,
      );
      return doc
        ? { trust: mergeTrust(doc), source: 'payload' }
        : { trust: STATIC_INTERVENTIONAL_TRUST_CONTENT, source: 'static' };
    } catch (err) {
      console.warn(
        '[interventional-cardiology] Payload trust fetch failed, using static fallback:',
        err,
      );
      return { trust: STATIC_INTERVENTIONAL_TRUST_CONTENT, source: 'static' };
    }
  },
  ['interventional-cardiology-trust-v2'],
  {
    revalidate: REVALIDATE_SECONDS,
    tags: [
      CACHE_TAGS.interventionalCardiology,
      CACHE_TAGS.interventionalCardiologyTrust,
      CACHE_TAGS.interventionalCardiologySilo,
    ],
  },
);

const fetchPageDoc = (slug: string) =>
  unstable_cache(
    async (): Promise<PayloadInterventionalPage | null> => {
      try {
        return await payloadFindBySlug(
          'interventional-cardiology-pages',
          slug,
          1,
          REVALIDATE_SECONDS,
        );
      } catch (err) {
        console.warn(
          `[interventional-cardiology] Payload page fetch failed for ${slug}, using static fallback:`,
          err,
        );
        return null;
      }
    },
    ['interventional-cardiology-page-v2', slug],
    {
      revalidate: REVALIDATE_SECONDS,
      tags: [
        CACHE_TAGS.interventionalCardiologyPage(slug),
        CACHE_TAGS.interventionalCardiology,
        CACHE_TAGS.interventionalCardiologySilo,
      ],
    },
  )();

/**
 * Loads full Interventional Cardiology page data from Payload CMS v3
 * with graceful fallback to the static 28-protocol catalog & 26 unique pillars.
 */
export const getInterventionalPageData = cache(
  async (
    slug: string,
    locationContext?: InterventionalLocationContext,
  ): Promise<InterventionalPageData | null> => {
    const canonical = resolveCanonicalInterventionalPillarSlug(slug);
    if (!canonical) return null;
    const basePage = getInterventionalPageBySlug(canonical);
    if (!basePage) return null;

    const [{ catalog, source: catalogSource }, { trust, source: trustSource }, pageDoc] =
      await Promise.all([getCachedCatalog(), getCachedTrust(), fetchPageDoc(canonical)]);

    const data: InterventionalPageData = {
      routeSlug: canonical,
      page: mergePage(pageDoc, basePage),
      catalog,
      trust,
      source: {
        page: pageDoc ? 'payload' : 'static',
        catalog: catalogSource,
        trust: trustSource,
      },
    };

    return locationContext ? localizeInterventionalPageData(data, locationContext) : data;
  },
);

export const getInterventionalCategoryHubData = cache(async () => {
  const [{ catalog, source: catalogSource }, { trust, source: trustSource }] =
    await Promise.all([getCachedCatalog(), getCachedTrust()]);
  return {
    catalog,
    trust,
    source: { catalog: catalogSource, trust: trustSource },
  };
});

export const getInterventionalGuideBySlug = cache(
  async (slug: string): Promise<InterventionalGuideContent | null> => {
    return getStaticInterventionalGuideBySlug(slug) ?? null;
  },
);
