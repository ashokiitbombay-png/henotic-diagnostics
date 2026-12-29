import Link from 'next/link';
import Image from 'next/image';
import {
  Activity,
  Calendar,
  CheckCircle2,
  Droplets,
  FileText,
  FlaskConical,
  Home,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type {
  AllergyLocationContext,
  AllergyPageContent,
  AllergyPanel,
  AllergyTrustContent,
} from '@/config/allergy-test';
import {
  ALLERGY_HERO_SERP_IMAGE,
  ALLERGY_PHONE_DISPLAY,
  ALLERGY_PHONE_HREF,
  ALLERGY_SERVICE_KEYWORDS,
  ALLERGY_SPECTRUM_CSS,
  formatAllergyINR,
} from '@/config/allergy-test';
import CurvedMedicalLines from './CurvedMedicalLines';
import { servicePath } from '@/lib/pseo/urls';

interface AllergyHeroCardProps {
  routeSlug: string;
  page: AllergyPageContent;
  panels: AllergyPanel[];
  trust: AllergyTrustContent;
  locationContext?: AllergyLocationContext;
  onOpenBooking: (panel?: AllergyPanel) => void;
}

const CLINICAL_HIGHLIGHTS = [
  {
    label: 'Zero Skin Pricks',
    sub: 'Safe Blood IgE Test',
    icon: Droplets,
    cardClass: 'bg-gradient-to-br from-emerald-50/80 to-white border-emerald-200/75',
    iconClass: 'w-7 h-7 rounded-lg bg-emerald-100/90 text-emerald-700 flex items-center justify-center',
  },
  {
    label: 'No Fasting Needed',
    sub: 'Eat & Medicate Normally',
    icon: CheckCircle2,
    cardClass: 'bg-gradient-to-br from-pink-50/80 to-white border-pink-200/75',
    iconClass: 'w-7 h-7 rounded-lg bg-pink-100/90 text-pink-700 flex items-center justify-center',
  },
  {
    label: 'Home Collection',
    sub: 'Free Doorstep Visit',
    icon: Home,
    cardClass: 'bg-gradient-to-br from-purple-50/80 to-white border-purple-200/75',
    iconClass: 'w-7 h-7 rounded-lg bg-purple-100/90 text-purple-700 flex items-center justify-center',
  },
  {
    label: 'Class 0–6 Report',
    sub: 'MD Pathologist Verified',
    icon: FileText,
    cardClass: 'bg-gradient-to-br from-indigo-50/80 to-white border-indigo-200/75',
    iconClass: 'w-7 h-7 rounded-lg bg-indigo-100/90 text-indigo-700 flex items-center justify-center',
  },
] as const;

/**
 * Conversion & AEO Quick-Answer Hero Card directly beneath ServiceHero.
 * Uses <h2> because ServiceHero renders the page's single <h1>.
 */
export default function AllergyHeroCard({
  routeSlug,
  page,
  panels,
  trust,
  locationContext,
  onOpenBooking,
}: AllergyHeroCardProps) {
  const defaultPanel = panels.find((p) => p.popular) ?? panels[0];
  const startingPanel = panels.reduce<AllergyPanel | undefined>(
    (lowest, panel) => (!lowest || panel.offerPrice < lowest.offerPrice ? panel : lowest),
    panels[0],
  );
  const locationLabel =
    locationContext?.locationName && locationContext?.regionName
      ? `${locationContext.locationName}, ${locationContext.regionName}${locationContext.pincode ? ` (PIN ${locationContext.pincode})` : ''}`
      : locationContext?.regionName
      ? locationContext.regionName
      : 'Kharghar, Navi Mumbai';

  const heroImageUrl = page.primaryImage?.url || ALLERGY_HERO_SERP_IMAGE;

  return (
    <section
      aria-labelledby="allergy-hero-card-heading"
      className="relative rounded-[2rem] sm:rounded-[2.25rem] bg-white/95 backdrop-blur-xl border border-white/95 ring-1 ring-purple-200/70 shadow-[0_26px_70px_-16px_rgba(88,28,135,0.16)] overflow-hidden p-4 sm:p-8 lg:p-11"
    >
      <div
        className="absolute top-0 inset-x-0 h-1.5 pointer-events-none"
        style={{ background: ALLERGY_SPECTRUM_CSS }}
        aria-hidden="true"
      />
      <div
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gradient-to-br from-violet-300/30 via-fuchsia-300/25 to-pink-200/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-gradient-to-tr from-pink-300/25 via-purple-200/20 to-emerald-200/25 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-7 space-y-5 text-left min-w-0">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200/80 text-[11px] font-extrabold uppercase tracking-wider text-purple-900">
            <Sparkles className="w-3.5 h-3.5 text-purple-600" aria-hidden="true" />
            <span>{page.eyebrow}</span>
          </div>

          <h2
            id="allergy-hero-card-heading"
            className="text-[24px] sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight leading-[1.18]"
          >
            {page.keyword}:{' '}
            <span className="bg-gradient-to-r from-purple-700 via-fuchsia-600 to-rose-600 bg-clip-text text-transparent">
              Specific IgE &amp; 200+ Allergens
            </span>{' '}
            <span className="block sm:inline text-xl sm:text-3xl lg:text-4xl text-slate-800">
              | Cost &amp; Home Visit in {locationLabel}
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-medium">
            {page.intro}
          </p>

          {/* AEO Quick-Answer Box (Speakable Schema Selector) */}
          <div
            id="quick-answer"
            className="allergy-quick-answer rounded-2xl border border-purple-200/80 bg-gradient-to-br from-purple-50/75 via-white to-emerald-50/50 p-4 sm:p-5 shadow-xs"
          >
            <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-purple-800 mb-1.5">
              <Activity className="w-3.5 h-3.5 text-purple-600" aria-hidden="true" />
              <span>Quick Clinical Answer</span>
            </span>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
              {page.quickAnswer}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            {CLINICAL_HIGHLIGHTS.map((badge, idx) => {
              const IconComp = badge.icon;
              return (
                <div
                  key={idx}
                  className={`p-3 rounded-2xl border shadow-sm flex flex-col gap-1.5 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 ${badge.cardClass}`}
                >
                  <div className={badge.iconClass}>
                    <IconComp className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-extrabold text-slate-900 leading-tight">{badge.label}</span>
                  <span className="text-[11px] text-slate-600 font-medium">{badge.sub}</span>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
            <a
              href={ALLERGY_PHONE_HREF}
              className="hc-btn-primary inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-4 rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-700 hover:from-violet-700 hover:via-purple-700 hover:to-indigo-800 text-white font-extrabold text-sm sm:text-base shadow-[0_14px_30px_-6px_rgba(109,40,217,0.48)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
            >
              <Phone className="w-4 h-4 text-emerald-300 animate-pulse" aria-hidden="true" />
              <span>Call Us: {ALLERGY_PHONE_DISPLAY}</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenBooking(defaultPanel)}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-4 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-purple-950 hover:from-black hover:to-purple-900 text-white font-extrabold text-sm sm:text-base shadow-[0_14px_30px_-6px_rgba(15,23,42,0.40)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
            >
              <Calendar className="w-4 h-4 text-pink-400" aria-hidden="true" />
              <span>Book Allergy Test</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-semibold text-slate-600">
            <div className="inline-flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/70">
              <Image
                src={trust.googleGBadge}
                alt="Google Reviews Verified"
                width={16}
                height={16}
                sizes="16px"
                quality={75}
                className="w-4 h-4 object-contain"
              />
              <span className="font-extrabold text-slate-900">{trust.googleRating.rating} / 5</span>
              <span className="text-amber-700" aria-hidden="true">★★★★★</span>
              <span>({trust.googleRating.reviewCount.toLocaleString('en-IN')}+ Reviews)</span>
            </div>
            <div className="inline-flex items-center gap-1.5 text-emerald-800 bg-emerald-50/80 px-3 py-1.5 rounded-xl border border-emerald-200/70">
              <Home className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
              <span>Free Home Collection · Veg, Non-Veg, Drug &amp; 200+ Panels</span>
            </div>
          </div>
        </div>

        {/* Visual 3D Arch Card */}
        <div className="lg:col-span-5 min-w-0">
          <figure className="group/hero relative mx-auto w-full max-w-md lg:max-w-none rounded-[2rem] bg-white ring-1 ring-purple-200/90 hover:ring-purple-300 shadow-[0_24px_60px_-14px_rgba(124,58,237,0.22),0_10px_24px_-8px_rgba(219,39,119,0.14)] hover:-translate-y-1 transition-all duration-500 overflow-hidden">
            <div className="relative pt-4 px-4 pb-0 bg-gradient-to-b from-purple-100/75 via-pink-50/45 to-white overflow-visible">
              <div className="relative z-30 flex items-center justify-between gap-2 mb-1">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800 text-white text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider shadow-[0_6px_16px_rgba(15,23,42,0.28)] ring-1 ring-white/15">
                  <FlaskConical className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                  <span>Specific IgE Lab</span>
                </span>

                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500 text-white text-[10px] sm:text-[11px] font-black uppercase tracking-wide shadow-[0_6px_16px_-4px_rgba(5,150,105,0.48)] ring-1 ring-white/40">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-100 shrink-0" aria-hidden="true" />
                  <span>NABL &amp; ISO</span>
                </span>
              </div>

              <div className="relative h-64 sm:h-[290px] lg:h-[310px] pt-4 flex justify-center items-end overflow-visible">
                <div
                  className="absolute bottom-5 left-1/2 -translate-x-1/2 w-56 sm:w-64 h-56 sm:h-64 rounded-full bg-gradient-to-tr from-purple-500/40 via-pink-400/40 to-amber-300/30 blur-3xl opacity-75 group-hover/hero:opacity-100 group-hover/hero:scale-110 transition-all duration-500 pointer-events-none"
                  aria-hidden="true"
                />

                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[88%] sm:w-[86%] h-[196px] sm:h-[224px] lg:h-[240px] rounded-t-[105px] sm:rounded-t-[120px] bg-gradient-to-b from-[#e9d5ff] via-[#f5e8ff] to-[#fdf4ff] border-t-2 border-x-2 border-purple-400/80 shadow-[inset_0_14px_32px_rgba(255,255,255,0.72),0_14px_32px_-8px_rgba(124,58,237,0.20)] overflow-hidden transition-transform duration-500 ease-out group-hover/hero:scale-[1.03]">
                  <CurvedMedicalLines strokeColor="#7c3aed" />
                </div>

                <div className="relative z-10 w-full flex justify-center items-end group-hover/hero:-translate-y-2 transition-transform duration-500 ease-out">
                  <Image
                    src={heroImageUrl}
                    alt={page.primaryImage?.alt || `${page.keyword} at Henotic Diagnostics`}
                    width={page.primaryImage?.width || 1200}
                    height={page.primaryImage?.height || 630}
                    loading="eager"
                    sizes="(max-width: 768px) 92vw, 480px"
                    quality={75}
                    className="h-[220px] sm:h-[256px] lg:h-[272px] w-auto object-contain object-bottom drop-shadow-[0_18px_22px_rgba(0,0,0,0.22)] select-none"
                  />
                </div>

                {startingPanel && (
                  <div className="absolute bottom-4 right-3 z-20 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-lg border border-purple-200/90 text-right">
                    <span className="block text-[10px] font-extrabold uppercase tracking-wider text-purple-700">
                      Starts From
                    </span>
                    <span className="text-xl sm:text-2xl font-black text-slate-950 leading-tight">
                      ₹{formatAllergyINR(startingPanel.offerPrice)}
                    </span>
                    <span className="block text-[10px] line-through text-slate-400 font-bold">
                      MRP ₹{formatAllergyINR(startingPanel.mrp)}
                    </span>
                  </div>
                )}

                <div
                  className="absolute bottom-0 inset-x-0 h-10 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none z-10"
                  aria-hidden="true"
                />
              </div>
            </div>

            <figcaption className="px-5 py-3.5 bg-white border-t border-slate-100 text-center">
              <p className="text-xs font-bold text-slate-800">{page.primaryImage?.caption}</p>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Popular Allergy Search Keyword Bar */}
      <nav aria-label="Allergy Testing Services" className="relative z-10 mt-6 pt-5 border-t border-slate-100">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 mr-1">
            Popular Allergy Searches:
          </span>
          {ALLERGY_SERVICE_KEYWORDS.map((item) => {
            const isCurrent = item.slug === routeSlug;
            return (
              <Link
                key={item.slug}
                href={servicePath(item.slug)}
                prefetch={false}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition ${
                  isCurrent
                    ? 'bg-purple-700 text-white border-purple-700 shadow-xs'
                    : 'bg-slate-50/90 text-slate-700 border-slate-200 hover:border-purple-300 hover:text-purple-800'
                }`}
              >
                {item.keyword}
              </Link>
            );
          })}
        </div>
      </nav>
    </section>
  );
}
