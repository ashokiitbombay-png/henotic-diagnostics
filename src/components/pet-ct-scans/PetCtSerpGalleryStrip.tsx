import Image from 'next/image';
import type { PetCtSerpImage } from '@/config/pet-ct-scans';
import { toAbsolutePetCtImageUrl } from '@/config/pet-ct-scans';

interface PetCtSerpGalleryStripProps {
  images: [PetCtSerpImage, PetCtSerpImage, PetCtSerpImage];
  heading?: string;
}

/**
 * Crawlable SSR 3-Image Visual Clinical Strip optimized for Google Organic
 * 3-thumbnail SERP display (matching the Kokilaben Hospital SERP reference).
 *
 * Emits eager, descriptive, high-res WebP `<figure>` + `<figcaption>` cards with
 * inline Schema.org `ImageObject` microdata directly below the Hero / Quick Answer.
 */
export default function PetCtSerpGalleryStrip({
  images,
  heading = 'Inside Our Digital ToF PET-CT & Nuclear Medicine Suites',
}: PetCtSerpGalleryStripProps) {
  return (
    <section
      aria-label={heading}
      itemScope
      itemType="https://schema.org/ImageGallery"
      className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="rounded-[2rem] border border-purple-200/70 bg-white/95 p-4 shadow-sm sm:p-6">
        <p
          itemProp="name"
          className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-purple-800"
        >
          {heading}
        </p>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
          {images.map((img, idx) => {
            const absUrl = toAbsolutePetCtImageUrl(img.url);
            const localOrCdnSrc = img.url.startsWith('https://www.henoticdiagnostics.com/')
              ? img.url.slice('https://www.henoticdiagnostics.com'.length)
              : img.url;
            return (
              <figure
                key={`${absUrl}-${idx}`}
                itemProp="associatedMedia"
                itemScope
                itemType="https://schema.org/ImageObject"
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-xs transition hover:border-purple-300 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                  <Image
                    src={localOrCdnSrc}
                    overrideSrc={absUrl}
                    alt={img.alt}
                    title={img.title}
                    width={img.width}
                    height={img.height}
                    loading="lazy"
                    sizes="(max-width: 640px) 360px, (max-width: 1200px) 32vw, 400px"
                    quality={75}
                    itemProp="contentUrl"
                    className={`h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] ${
                      absUrl.includes('nuclear-medicine-3d-fusion-review')
                        ? 'object-[50%_58%]'
                        : 'object-center'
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
