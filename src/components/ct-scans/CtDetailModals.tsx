'use client';
import Image from 'next/image';

import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CATEGORY_EXAMPLE_SHORT_LABELS,
  CT_CATEGORIES,
  SCAN_PRICE_MAP,
  SCAN_PROTOCOL_MAP,
  formatInr,
  type CtAwardItem,
  type CtCategorySuite,
  type CtCertificateItem,
  type CtFacilityItem,
  type CtProtocolKind,
} from '@/config/ct-scans';

function getProtocolChip(protocol: CtProtocolKind) {
  switch (protocol) {
    case 'Plain (NCCT)':
      return 'border-[#0F4C81]/20 bg-[#F1F6FC] text-[#0F4C81]';
    case 'Contrast (CECT)':
      return 'border-[#0E7490]/25 bg-[#EFF8FA] text-[#0E7490]';
    case 'HRCT':
      return 'border-emerald-200 bg-emerald-50 text-emerald-800';
    case 'Angiography':
      return 'border-indigo-200 bg-indigo-50 text-indigo-800';
    case 'Add-On':
      return 'border-amber-200 bg-amber-50 text-amber-800';
    default:
      return 'border-[#B88A44]/35 bg-[#FFFBF2] text-[#6B3309]';
  }
}

interface CtDetailModalsProps {
  activeDrawerCategory: CtCategorySuite | null;
  setActiveDrawerCategory: (cat: CtCategorySuite | null) => void;
  regionRateStats: Record<string, { count: number; minPrice: number; maxPrice: number }>;
  onJumpToCategory: (filterKey: string) => void;
  onEnquireScan: (scanName: string) => void;
  selectedCert: CtCertificateItem | null;
  setSelectedCert: (cert: CtCertificateItem | null) => void;
  certificates: CtCertificateItem[];
  selectedFacility: CtFacilityItem | null;
  setSelectedFacility: (item: CtFacilityItem | null) => void;
  facilityGallery: CtFacilityItem[];
  selectedAward: CtAwardItem | null;
  setSelectedAward: (award: CtAwardItem | null) => void;
  awards: CtAwardItem[];
}

export default function CtDetailModals({
  activeDrawerCategory,
  setActiveDrawerCategory,
  regionRateStats,
  onJumpToCategory,
  onEnquireScan,
  selectedCert,
  setSelectedCert,
  certificates,
  selectedFacility,
  setSelectedFacility,
  facilityGallery,
  selectedAward,
  setSelectedAward,
  awards,
}: CtDetailModalsProps) {
  return (
    <>
      {/* Category Spec Slide-Over Drawer */}
      {activeDrawerCategory && (() => {
        const stats = regionRateStats[activeDrawerCategory.filterKey];
        const count = stats?.count ?? activeDrawerCategory.examples.length;
        const rangeLabel = stats
          ? `₹${formatInr(stats.minPrice)} – ₹${formatInr(stats.maxPrice)}`
          : `From ₹${activeDrawerCategory.offerPrice}`;
        return (
          <div
            className="fixed inset-0 z-50 flex justify-end bg-[#061428]/65 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ct-drawer-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveDrawerCategory(null);
            }}
          >
            <div className="hc-slide-in-right flex h-full w-full max-w-lg flex-col bg-white shadow-2xl">
              <div className="relative bg-gradient-to-r from-[#061428] via-[#0B2648] to-[#0F4C81] p-5 text-white">
                <div className="authority-dark-grid pointer-events-none absolute inset-0 opacity-20" />
                <div className="relative flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5E1B8]">
                      {activeDrawerCategory.topPill} · {count} Examinations
                    </p>
                    <h2 id="ct-drawer-title" className="mt-1 font-display text-xl font-extrabold">
                      {activeDrawerCategory.title}
                    </h2>
                    <p className="mt-1 text-xs text-slate-300">Official Range: {rangeLabel}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveDrawerCategory(null)}
                    aria-label="Close CT suite drawer"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="relative mt-4 flex gap-1.5 overflow-x-auto pb-1">
                  {CT_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveDrawerCategory(cat)}
                      className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                        activeDrawerCategory.id === cat.id
                          ? 'border-[#D4AF6A] bg-[#D4AF6A]/20 text-[#F5E1B8]'
                          : 'border-white/20 bg-white/5 text-slate-200 hover:bg-white/15'
                      }`}
                    >
                      {cat.filterKey}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 space-y-5 overflow-y-auto p-5">
                <div
                  className={`overflow-hidden rounded-2xl border p-4 ${activeDrawerCategory.archTheme.archBg} ${activeDrawerCategory.archTheme.accentBorder}`}
                >
                  <Image
                    src={activeDrawerCategory.imageUrl}
                    alt={activeDrawerCategory.imageAlt}
                    className="mx-auto h-44 w-auto object-contain"
                    width={400}
                    height={300}
                    sizes="(max-width: 768px) 80vw, 320px"
                    quality={75}
                  />
                </div>
                <p className="text-sm leading-relaxed text-slate-700">
                  {activeDrawerCategory.description}
                </p>
                <div className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
                  <p className="font-bold uppercase tracking-wider text-[#0F4C81]">Protocol Note</p>
                  <p className="leading-relaxed">{activeDrawerCategory.protocolNote}</p>
                  <p className="pt-2 font-bold uppercase tracking-wider text-[#0E7490]">Preparation</p>
                  <p className="leading-relaxed">{activeDrawerCategory.prepSummary}</p>
                </div>

                <div>
                  <p className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-[#061428]">
                    Featured Official CT Examinations
                  </p>
                  <div className="space-y-2">
                    {activeDrawerCategory.examples.map((example) => {
                      const price = SCAN_PRICE_MAP.get(example);
                      const proto = SCAN_PROTOCOL_MAP.get(example);
                      const label = CATEGORY_EXAMPLE_SHORT_LABELS[example] ?? example;
                      return (
                        <div
                          key={example}
                          className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-[#061428]">{label}</p>
                            <div className="mt-1 flex items-center gap-2">
                              {proto && (
                                <span
                                  className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${getProtocolChip(proto)}`}
                                >
                                  {proto}
                                </span>
                              )}
                              {price !== undefined && (
                                <span className="text-xs font-extrabold text-[#047857] tabular-nums">
                                  ₹{formatInr(price)}
                                </span>
                              )}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              onEnquireScan(price ? `${example} (₹${formatInr(price)})` : example)
                            }
                            className="shrink-0 rounded-lg bg-[#061428] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#0F4C81]"
                          >
                            Book
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex gap-2 border-t border-slate-200 bg-slate-50 p-4">
                <button
                  type="button"
                  onClick={() => {
                    const key = activeDrawerCategory.filterKey;
                    setActiveDrawerCategory(null);
                    onJumpToCategory(key);
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#061428] to-[#0F4C81] px-4 py-3 text-xs font-bold text-white"
                >
                  <span>View All {count} Scans</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Certificate Lightbox */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061428]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ct-cert-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedCert(null);
          }}
        >
          <div className="hc-fade-zoom max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border border-[#D4AF6A]/40 bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-3 bg-gradient-to-r from-[#061428] to-[#0F4C81] px-6 py-4 text-white">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5E1B8]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF6A]" />
                  <span>Accreditation Certificate</span>
                </p>
                <h2 id="ct-cert-modal-title" className="mt-0.5 font-display text-lg font-extrabold sm:text-xl">
                  {selectedCert.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-4 p-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <Image
                  src={selectedCert.certImage}
                  alt={`${selectedCert.name} certificate`}
                  className="mx-auto max-h-[55vh] w-auto rounded-lg object-contain"
                  width={1200}
                  height={900}
                  sizes="(max-width: 768px) 92vw, 760px"
                  quality={75}
                />
              </div>
              <p className="text-xs font-semibold text-[#0F4C81]">{selectedCert.authority}</p>
              <p className="text-sm leading-relaxed text-slate-600">{selectedCert.desc}</p>
              <div className="flex flex-wrap gap-2">
                {certificates.map((cert) => (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className={`rounded-full border px-3 py-1 text-xs font-bold transition ${
                      selectedCert.id === cert.id
                        ? 'border-[#0F4C81] bg-[#0F4C81] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {cert.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Facility Lightbox */}
      {selectedFacility && (() => {
        const idx = Math.max(0, facilityGallery.findIndex((f) => f.title === selectedFacility.title));
        const go = (delta: number) =>
          setSelectedFacility(facilityGallery[(idx + delta + facilityGallery.length) % facilityGallery.length]);
        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#061428]/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ct-facility-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedFacility(null);
            }}
          >
            <div className="hc-fade-zoom w-full max-w-3xl overflow-hidden rounded-[2rem] border border-[#D4AF6A]/40 bg-white shadow-2xl">
              <div className="flex items-start justify-between gap-3 bg-gradient-to-r from-[#061428] to-[#0F4C81] px-6 py-4 text-white">
                <div>
                  <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5E1B8]">
                    <Building2 className="h-3.5 w-3.5 text-[#D4AF6A]" />
                    <span>
                      {selectedFacility.tag} · {idx + 1} / {facilityGallery.length}
                    </span>
                  </p>
                  <h2 id="ct-facility-modal-title" className="mt-0.5 font-display text-lg font-extrabold sm:text-xl">
                    {selectedFacility.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedFacility(null)}
                  aria-label="Close facility image"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="relative bg-slate-950">
                <Image
                  src={selectedFacility.image}
                  alt={selectedFacility.alt}
                  className={`max-h-[60vh] w-full object-contain ${selectedFacility.objectPosition}`}
                  width={1200}
                  height={900}
                  sizes="(max-width: 768px) 92vw, 760px"
                  quality={75}
                />
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous facility photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#061428] shadow-lg hover:bg-white"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next facility photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#061428] shadow-lg hover:bg-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
              <div className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center">
                <p className="text-sm text-slate-600">{selectedFacility.subtitle}</p>
                <span className={`shrink-0 rounded-full border px-3 py-1 text-xs font-bold ${selectedFacility.badgeClass}`}>
                  <CheckCircle2 className="mr-1 inline h-3.5 w-3.5" />
                  {selectedFacility.badge}
                </span>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Award Lightbox */}
      {selectedAward && (() => {
        const idx = Math.max(0, awards.findIndex((a) => a.id === selectedAward.id));
        const go = (delta: number) =>
          setSelectedAward(awards[(idx + delta + awards.length) % awards.length]);
        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#061428]/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ct-award-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedAward(null);
            }}
          >
            <div className="hc-fade-zoom w-full max-w-2xl overflow-hidden rounded-[2rem] border border-[#D4AF6A]/40 bg-white shadow-2xl">
              <div className="flex items-start justify-between gap-3 bg-gradient-to-r from-[#061428] to-[#0F4C81] px-6 py-4 text-white">
                <div>
                  <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5E1B8]">
                    <Award className="h-3.5 w-3.5 text-[#D4AF6A]" />
                    <span>
                      {selectedAward.category} · {selectedAward.year}
                    </span>
                  </p>
                  <h2 id="ct-award-modal-title" className="mt-0.5 font-display text-lg font-extrabold sm:text-xl">
                    {selectedAward.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedAward(null)}
                  aria-label="Close award preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="relative bg-slate-950 p-4">
                <Image
                  src={selectedAward.image}
                  alt={selectedAward.title}
                  className="mx-auto max-h-[55vh] w-auto rounded-lg object-contain"
                  width={1200}
                  height={900}
                  sizes="(max-width: 768px) 92vw, 760px"
                  quality={75}
                />
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous award"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#061428] shadow-lg hover:bg-white"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next award"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#061428] shadow-lg hover:bg-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
              <div className="space-y-1 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#8A6118]">
                  {selectedAward.organization}
                </p>
                <p className="text-sm leading-relaxed text-slate-600">{selectedAward.description}</p>
              </div>
            </div>
          </div>
        );
      })()}
    </>
  );
}
