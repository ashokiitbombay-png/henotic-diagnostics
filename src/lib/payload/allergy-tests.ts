import 'server-only';
import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { payloadFind, payloadFindBySlug, payloadFindGlobal } from '@/lib/payload/client';
import { CACHE_TAGS } from '@/lib/cache/tags';
import type {
  PayloadAllergyPage,
  PayloadAllergyPanel,
  PayloadAllergyTrust,
  PayloadMediaUpload,
  PayloadTextRow,
} from '@/types/payload';
import {
  STATIC_ALLERGY_PANELS,
  STATIC_ALLERGY_TRUST_CONTENT,
  buildAllergyTokenResolver,
  getStaticAllergyPage,
  localizeAllergyPageData,
  orderAllergyPanelsForPage,
  resolveAllergyPageTokens,
  type AllergyLocationContext,
  type AllergyPageContent,
  type AllergyPageData,
  type AllergyPanel,
  type AllergyTrustContent,
} from '@/config/allergy-test';

/**
 * Allergy Testing & Specific IgE Authority Pages — Payload CMS data access layer.
 *
 * Source priority (per field group):
 *   1. Payload CMS  (collections `allergy-panels`, `allergy-pages`, global `allergy-trust`)
 *   2. Static config in `src/config/allergy-test/` (always available)
 *
 * Payload values override static values field-by-field; when PAYLOAD_CMS_URL is
 * unset or unreachable, static clinical content serves transparently.
 */

const REVALIDATE_SECONDS = 86400;

function payloadBaseUrl(): string {
  return process.env.PAYLOAD_CMS_URL?.replace(/\/+$/, '') || '';
}

function absoluteMediaUrl(url: string | undefined): string | undefined {
  if (!url) return undefined;
  if (/^https?:\/\//i.test(url)) return url;
  const base = payloadBaseUrl();
  return base ? `${base}${url.startsWith('/') ? '' : '/'}${url}` : undefined;
}

function mediaUrl(media: PayloadMediaUpload | string | null | undefined, fallback?: string): string | undefined {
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

function mapPanel(doc: PayloadAllergyPanel, base?: AllergyPanel): AllergyPanel | null {
  const mrp = doc.pricing?.mrp ?? base?.mrp;
  const offerPrice = doc.pricing?.sellingPrice ?? base?.offerPrice;
  if (!doc.code || !doc.title || mrp == null || offerPrice == null) return base ?? null;

  const media = typeof doc.image === 'object' ? doc.image : null;
  const imageUrl = mediaUrl(doc.image, doc.imageUrl) ?? base?.imageUrl ?? '';
  const pct = mrp > 0 ? Math.round(((mrp - offerPrice) / mrp) * 100) : 0;
  const colHeadersRaw = textRows(doc.colHeaders);
  const colHeaders: [string, string] =
    colHeadersRaw && colHeadersRaw.length >= 2
      ? [colHeadersRaw[0], colHeadersRaw[1]]
      : base?.colHeaders ?? ['Parameter', 'Allergen Coverage'];

  return {
    id: base?.id ?? `panel-${doc.code.toLowerCase()}`,
    code: doc.code,
    badgeNumber: doc.badgeNumber ?? base?.badgeNumber ?? '1',
    topPillLabel: doc.topPillLabel ?? base?.topPillLabel ?? 'ESSENTIAL',
    discountBadge: doc.discountLabel || (pct > 0 ? `${pct}% OFF` : base?.discountBadge ?? ''),
    tags: textRows(doc.tags) ?? base?.tags ?? ['SPECIFIC IgE', 'NO FASTING', 'HOME COLLECTION'],
    testsCountNumber: doc.testsCountNumber ?? base?.testsCountNumber ?? '60+',
    testsCountUnit: doc.testsCountUnit ?? base?.testsCountUnit ?? 'Allergens',
    shortTag: doc.shortTag ?? base?.shortTag ?? '',
    title: doc.title,
    subtitle: doc.subtitle ?? base?.subtitle ?? '',
    imageUrl,
    imageAlt: doc.imageAlt ?? media?.alt ?? base?.imageAlt ?? doc.title,
    imageWidth: media?.width ?? doc.imageWidth ?? base?.imageWidth ?? 800,
    imageHeight: media?.height ?? doc.imageHeight ?? base?.imageHeight ?? 600,
    totalTestsLabel: doc.totalTestsLabel ?? base?.totalTestsLabel ?? '',
    totalTestsCount: doc.totalTestsCount ?? base?.totalTestsCount ?? '',
    tat: doc.tat ?? base?.tat ?? '24–48 Hrs Report',
    mrp,
    offerPrice,
    savings: Math.max(0, mrp - offerPrice),
    sampleType: doc.sampleType ?? base?.sampleType ?? 'Venous Blood (Serum IgE)',
    recommendedFor: doc.recommendedFor ?? base?.recommendedFor ?? 'Food / Inhalant / Drug Allergy Workup',
    popular: doc.popular ?? base?.popular ?? false,
    ribbonText: doc.ribbonText ?? base?.ribbonText ?? '',
    colHeaders,
    archTheme: { ...(base?.archTheme ?? STATIC_ALLERGY_PANELS[0].archTheme), ...(doc.theme ?? {}) },
    parameters:
      nonEmpty(doc.parameters?.filter((p) => p?.param && p?.detail)) ?? base?.parameters ?? [],
  };
}

function mergePage(doc: PayloadAllergyPage | null, base: AllergyPageContent): AllergyPageContent {
  if (!doc) return base;
  const pi = doc.primaryImage;
  const piMedia = pi?.media && typeof pi.media === 'object' ? pi.media : null;
  const piUrl = mediaUrl(pi?.media, pi?.url);

  const featuredFromRel = nonEmpty(doc.featuredPanels)
    ?.map((p) => (typeof p === 'object' ? p.code : undefined))
    .filter((c): c is string => Boolean(c));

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
          alt: pi?.alt || piMedia?.alt || base.primaryImage.alt,
          caption: pi?.caption || base.primaryImage.caption,
          width: piMedia?.width ?? pi?.width ?? base.primaryImage.width,
          height: piMedia?.height ?? pi?.height ?? base.primaryImage.height,
        }
      : {
          ...base.primaryImage,
          alt: pi?.alt || base.primaryImage.alt,
          caption: pi?.caption || base.primaryImage.caption,
        },
    featuredPanelCodes: featuredFromRel ?? textRows(doc.featuredPanelCodes) ?? base.featuredPanelCodes,
    whoShouldBook: textRows(doc.whoShouldBook) ?? base.whoShouldBook,
    sections: nonEmpty(doc.sections?.filter((s) => s?.heading && s?.body)) ?? base.sections,
    faqs: nonEmpty(doc.faqs?.filter((f) => f?.question && f?.answer)) ?? base.faqs,
    relatedSlugs: textRows(doc.relatedSlugs) ?? base.relatedSlugs,
    lastReviewed: doc.lastReviewed?.slice(0, 10) || base.lastReviewed,
  };
}

function mergeTrust(doc: PayloadAllergyTrust | null): AllergyTrustContent {
  const base = STATIC_ALLERGY_TRUST_CONTENT;
  if (!doc) return base;

  const baseDoctorsById = new Map(base.doctors.map((d) => [d.id, d]));

  return {
    ...base,
    googleRating: {
      ...base.googleRating,
      ...Object.fromEntries(Object.entries(doc.googleRating ?? {}).filter(([, v]) => v != null && v !== '')),
    },
    infrastructure:
      nonEmpty(doc.infrastructure)
        ?.map((i, idx) => {
          const fallback = base.infrastructure[idx] ?? base.infrastructure[0];
          const image = mediaUrl(i.image, i.imageUrl) ?? fallback.image;
          return {
            ...fallback,
            title: i.title || fallback.title,
            subtitle: i.subtitle ?? fallback.subtitle,
            image,
            tag: i.tag ?? fallback.tag,
          };
        })
        .filter((i) => i.image) ?? base.infrastructure,
    doctors:
      nonEmpty(doc.doctors)?.map((d, idx) => {
        const fallback = (d.doctorId ? baseDoctorsById.get(d.doctorId) : undefined) ?? base.doctors[idx] ?? base.doctors[0];
        return {
          ...fallback,
          id: d.doctorId || fallback.id,
          name: d.name || fallback.name,
          roleTitle: d.roleTitle ?? fallback.roleTitle,
          degrees: d.degrees ?? fallback.degrees,
          location: d.location ?? fallback.location,
          experienceBadge: d.experienceBadge ?? fallback.experienceBadge,
          quote: d.quote ?? fallback.quote,
          bio: d.bio ?? fallback.bio,
          highlights: nonEmpty(d.highlights) ?? fallback.highlights,
          focus: textRows(d.focus) ?? fallback.focus,
          image: mediaUrl(d.image, d.imageUrl) ?? fallback.image,
          theme: fallback.theme,
        };
      }) ?? base.doctors,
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
        accentGlow: a.accentGlow ?? '#8f64cf',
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

const fetchPanels = unstable_cache(
  async (): Promise<{ panels: AllergyPanel[]; source: 'payload' | 'static' }> => {
    try {
      const res = await payloadFind(
        'allergy-panels',
        {
          where: { isActive: { not_equals: false } },
          limit: 20,
          sort: 'sortOrder',
          depth: 1,
        },
        REVALIDATE_SECONDS,
      );
      const docs = res?.docs ?? [];
      if (docs.length === 0) return { panels: STATIC_ALLERGY_PANELS, source: 'static' };

      const staticByCode = new Map(STATIC_ALLERGY_PANELS.map((p) => [p.code, p]));
      const mapped = docs
        .map((d) => mapPanel(d, staticByCode.get(d.code)))
        .filter((p): p is AllergyPanel => Boolean(p && p.imageUrl));
      return mapped.length
        ? { panels: mapped, source: 'payload' }
        : { panels: STATIC_ALLERGY_PANELS, source: 'static' };
    } catch (err) {
      console.warn('[allergy-tests] Payload panels fetch failed, using static fallback:', err);
      return { panels: STATIC_ALLERGY_PANELS, source: 'static' };
    }
  },
  ['allergy-panels'],
  { tags: [CACHE_TAGS.allergyTests], revalidate: REVALIDATE_SECONDS },
);

const fetchTrust = unstable_cache(
  async (): Promise<{ trust: AllergyTrustContent; source: 'payload' | 'static' }> => {
    try {
      const doc = await payloadFindGlobal('allergy-trust', 1, REVALIDATE_SECONDS);
      return doc
        ? { trust: mergeTrust(doc), source: 'payload' }
        : { trust: STATIC_ALLERGY_TRUST_CONTENT, source: 'static' };
    } catch (err) {
      console.warn('[allergy-tests] Payload trust fetch failed, using static fallback:', err);
      return { trust: STATIC_ALLERGY_TRUST_CONTENT, source: 'static' };
    }
  },
  ['allergy-trust'],
  { tags: [CACHE_TAGS.allergyTests], revalidate: REVALIDATE_SECONDS },
);

async function fetchPageDoc(slug: string): Promise<PayloadAllergyPage | null> {
  return unstable_cache(
    async () => {
      try {
        const doc = await payloadFindBySlug('allergy-pages', slug, 1, REVALIDATE_SECONDS);
        return doc && doc.isActive !== false ? doc : null;
      } catch (err) {
        console.warn(`[allergy-tests] Payload page fetch failed for "${slug}", using static fallback:`, err);
        return null;
      }
    },
    ['allergy-page', slug],
    { tags: [CACHE_TAGS.service(slug), CACHE_TAGS.allergyTests], revalidate: REVALIDATE_SECONDS },
  )();
}

const fetchBaseAllergyData = cache(async (slug: string): Promise<AllergyPageData | null> => {
  const base = getStaticAllergyPage(slug);
  if (!base) return null;

  const [{ panels, source: panelsSource }, { trust, source: trustSource }, pageDoc] = await Promise.all([
    fetchPanels(),
    fetchTrust(),
    fetchPageDoc(base.slug),
  ]);

  const merged = mergePage(pageDoc, base);
  const resolve = buildAllergyTokenResolver(panels, merged.featuredPanelCodes);

  return {
    routeSlug: slug,
    page: resolveAllergyPageTokens(merged, resolve),
    panels: orderAllergyPanelsForPage(panels, merged.featuredPanelCodes),
    trust,
    source: { page: pageDoc ? 'payload' : 'static', panels: panelsSource, trust: trustSource },
  };
});

/**
 * Returns fully-resolved data for an Allergy Testing page (Tier 1, Tier 2 region hub, or Tier 3 micro-city),
 * or `null` when the slug is not an Allergy service. Memoized per request with React `cache()`.
 */
export async function getAllergyPageData(
  slug: string,
  locationContext?: AllergyLocationContext,
): Promise<AllergyPageData | null> {
  const baseData = await fetchBaseAllergyData(slug);
  if (!baseData) return null;
  return localizeAllergyPageData(baseData, locationContext);
}
