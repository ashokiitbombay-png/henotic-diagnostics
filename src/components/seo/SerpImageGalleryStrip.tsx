import Image from 'next/image';
import {
  buildSerpGalleryJsonLd,
  getSerpGalleryForCategory,
  toAbsoluteSerpImageUrl,
  type AnySerpGalleryCategorySlug,
  type GetSerpGalleryOptions,
} from '@/config/seo/serp-galleries';
import { safeJsonLd } from '@/lib/pseo/schema-graph';

export interface SerpImageGalleryStripProps extends GetSerpGalleryOptions {
  category: AnySerpGalleryCategorySlug;
  canonicalUrl: string;
  heading?: string;
}

/**
 * Reusable crawlable SSR 3-Image Visual Clinical Strip optimized for
 * Google Organic 3-thumbnail SERP display (matching the Kokilaben reference).
 *
 * Emits eager, descriptive `<figure>` + `<figcaption>` cards with inline
 * Schema.org `ImageGallery` / `ImageObject` microdata AND a matching JSON-LD
 * `@graph` block so every L2, L3, L4, and L5 silo page shares uniform rich media.
 */
export default function SerpImageGalleryStrip({
  category,
  canonicalUrl,
  heading,
  keyword,
  locationLabel,
  primaryImageOverride,
}: SerpImageGalleryStripProps) {
  const gallery = getSerpGalleryForCategory(category, {
    keyword,
    locationLabel,
    primaryImageOverride,
  });
  const resolvedHeading = heading || gallery.heading;
  const jsonLd = buildSerpGalleryJsonLd(canonicalUrl, resolvedHeading, gallery.images);

  return (
    <section
      aria-label={resolvedHeading}
      itemScope
      itemType="https://schema.org/ImageGallery"
      className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <div
        className={`rounded-[2rem] border ${gallery.accentBorderClass} bg-white/95 p-4 shadow-sm sm:p-6`}
      >
        <p
          itemProp="name"
          className={`mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] ${gallery.accentTextClass}`}
        >
          {resolvedHeading}
        </p>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
          {gallery.images.map((img, idx) => {
            const absUrl = toAbsoluteSerpImageUrl(img.url);
            const localOrCdnSrc = img.url.startsWith('https://www.henoticdiagnostics.com/')
              ? img.url.slice('https://www.henoticdiagnostics.com'.length)
              : img.url;
            return (
              <figure
                key={`${absUrl}-${idx}`}
                itemProp="associatedMedia"
                itemScope
                itemType="https://schema.org/ImageObject"
                className={`group overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-xs transition ${gallery.hoverBorderClass} hover:shadow-md`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                  <Image
                    src={localOrCdnSrc}
                    overrideSrc={absUrl}
                    alt={img.alt}
                    title={img.title}
                    width={img.width}
                    height={img.height}
                    loading="eager"
                    sizes="(max-width: 768px) 92vw, (max-width: 1200px) 32vw, 400px"
                    quality={75}
                    itemProp="contentUrl"
                    className={`h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] ${
                      img.objectPosition || 'object-center'
                    }`}
                  />
                </div>
                <figcaption
                  itemProp="caption"
                  className="px-3.5 py-2.5 text-[11px] font-semibold leading-snug text-slate-700"
                >
                  {img.caption}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
