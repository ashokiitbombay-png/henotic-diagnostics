'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  Award,
  Brain,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  HeartPulse,
  MapPin,
  Maximize2,
  Microscope,
  Navigation,
  Phone,
  Radiation,
  Scan,
  ShieldCheck,
  Stethoscope,
  X,
} from 'lucide-react';
import {
  HENOTIC_EMBED_MAP_URL,
  HENOTIC_MAPS_URL,
  HENOTIC_MAP_QUERY,
  HENOTIC_PHONE,
  HENOTIC_TEL_LINK,
  SUBLIME_GRADIENT,
  type CertifiedDivisionId,
  type CertifiedPartner,
  type PrepKey,
} from '@/config/certified-partners';

export type PartnerDepthMode = 'soft' | 'deep' | 'flat';

export interface PrepProtocolData {
  title: string;
  items: string[];
}

export interface RateCardSummary {
  henoticPrice: number;
  marketPrice: number;
  savings: number;
}

export interface BookingModalItem {
  centreTitle: string;
  pincode: string;
  locality: string;
  address: string;
  scanDefault: string;
}

export interface BookingFormState {
  name: string;
  phone: string;
  ageGender: string;
  scanName: string;
  date: string;
  time: string;
}

export const DIVISION_ICON_MAP: Record<
  CertifiedDivisionId,
  React.ComponentType<{ className?: string }>
> = {
  'blood-testing': Microscope,
  'sonography-services': Activity,
  'pet-nuclear-medicine': Radiation,
  'mri-ct-services': Scan,
  'cardiology-services': HeartPulse,
  'neuro-investigations': Brain,
  'specialist-hospital': Stethoscope,
};

export const SUBLIME_DIVISION_THEMES: Record<
  CertifiedDivisionId | 'flagship',
  {
    headerBg: string;
    edgeColor: string;
    badgeBg: string;
    badgeText: string;
    badgeBorder: string;
    activeChipBg: string;
    ringColor: string;
  }
> = {
  flagship: {
    headerBg: SUBLIME_GRADIENT.headerBg,
    edgeColor: SUBLIME_GRADIENT.edgeColor,
    badgeBg: 'bg-pink-50',
    badgeText: 'text-fuchsia-900',
    badgeBorder: 'border-pink-200',
    activeChipBg:
      'bg-gradient-to-r from-[#fc5c7d] to-[#6a82fb] text-white border-transparent shadow-sm',
    ringColor: SUBLIME_GRADIENT.ringColor,
  },
  'blood-testing': {
    headerBg: SUBLIME_GRADIENT.headerBg,
    edgeColor: SUBLIME_GRADIENT.edgeColor,
    badgeBg: 'bg-blue-50',
    badgeText: 'text-blue-800',
    badgeBorder: 'border-blue-200',
    activeChipBg:
      'bg-gradient-to-r from-[#fc5c7d] to-[#6a82fb] text-white border-transparent shadow-sm',
    ringColor: SUBLIME_GRADIENT.ringColor,
  },
  'sonography-services': {
    headerBg: SUBLIME_GRADIENT.headerBg,
    edgeColor: SUBLIME_GRADIENT.edgeColor,
    badgeBg: 'bg-teal-50',
    badgeText: 'text-teal-800',
    badgeBorder: 'border-teal-200',
    activeChipBg:
      'bg-gradient-to-r from-[#fc5c7d] to-[#6a82fb] text-white border-transparent shadow-sm',
    ringColor: SUBLIME_GRADIENT.ringColor,
  },
  'pet-nuclear-medicine': {
    headerBg: SUBLIME_GRADIENT.headerBg,
    edgeColor: SUBLIME_GRADIENT.edgeColor,
    badgeBg: 'bg-amber-50',
    badgeText: 'text-amber-900',
    badgeBorder: 'border-amber-200',
    activeChipBg:
      'bg-gradient-to-r from-[#fc5c7d] to-[#6a82fb] text-white border-transparent shadow-sm',
    ringColor: SUBLIME_GRADIENT.ringColor,
  },
  'mri-ct-services': {
    headerBg: SUBLIME_GRADIENT.headerBg,
    edgeColor: SUBLIME_GRADIENT.edgeColor,
    badgeBg: 'bg-indigo-50',
    badgeText: 'text-indigo-900',
    badgeBorder: 'border-indigo-200',
    activeChipBg:
      'bg-gradient-to-r from-[#fc5c7d] to-[#6a82fb] text-white border-transparent shadow-sm',
    ringColor: SUBLIME_GRADIENT.ringColor,
  },
  'cardiology-services': {
    headerBg: SUBLIME_GRADIENT.headerBg,
    edgeColor: SUBLIME_GRADIENT.edgeColor,
    badgeBg: 'bg-rose-50',
    badgeText: 'text-rose-900',
    badgeBorder: 'border-rose-200',
    activeChipBg:
      'bg-gradient-to-r from-[#fc5c7d] to-[#6a82fb] text-white border-transparent shadow-sm',
    ringColor: SUBLIME_GRADIENT.ringColor,
  },
  'neuro-investigations': {
    headerBg: SUBLIME_GRADIENT.headerBg,
    edgeColor: SUBLIME_GRADIENT.edgeColor,
    badgeBg: 'bg-violet-50',
    badgeText: 'text-violet-900',
    badgeBorder: 'border-violet-200',
    activeChipBg:
      'bg-gradient-to-r from-[#fc5c7d] to-[#6a82fb] text-white border-transparent shadow-sm',
    ringColor: SUBLIME_GRADIENT.ringColor,
  },
  'specialist-hospital': {
    headerBg: SUBLIME_GRADIENT.headerBg,
    edgeColor: SUBLIME_GRADIENT.edgeColor,
    badgeBg: 'bg-cyan-50',
    badgeText: 'text-cyan-900',
    badgeBorder: 'border-cyan-200',
    activeChipBg:
      'bg-gradient-to-r from-[#fc5c7d] to-[#6a82fb] text-white border-transparent shadow-sm',
    ringColor: SUBLIME_GRADIENT.ringColor,
  },
};

export function Tactile3DCard({
  children,
  className = '',
  depthMode = 'soft',
  edgeColor = SUBLIME_GRADIENT.edgeColor,
  ringColor = SUBLIME_GRADIENT.ringColor,
  isFlagship = false,
}: {
  children: React.ReactNode;
  className?: string;
  depthMode?: PartnerDepthMode;
  edgeColor?: string;
  ringColor?: string;
  isFlagship?: boolean;
}) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    isHovered: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (depthMode === 'flat' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const multiplier = depthMode === 'deep' ? 8.5 : 3.5;
    const rotateX = ((centerY - y) / centerY) * multiplier;
    const rotateY = ((x - centerX) / centerX) * multiplier;

    setTilt({
      rotateX,
      rotateY,
      glareX: (x / rect.width) * 100,
      glareY: (y / rect.height) * 100,
      isHovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, isHovered: false });
  };

  const transformStyle: React.CSSProperties =
    depthMode === 'flat'
      ? {
          boxShadow: isFlagship
            ? '0 10px 24px -8px rgba(180, 105, 188, 0.24), 0 0 0 1.5px rgba(180, 105, 188, 0.4)'
            : '0 6px 18px -6px rgba(15, 23, 42, 0.08), 0 0 0 1px rgba(203, 213, 225, 0.85)',
        }
      : {
          transform: tilt.isHovered
            ? `perspective(1200px) rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(
                2
              )}deg) translateY(-6px) scale3d(1.01, 1.01, 1.01)`
            : 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px) scale3d(1, 1, 1)',
          transformStyle: 'preserve-3d',
          transition: tilt.isHovered
            ? 'transform 100ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms ease'
            : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 450ms ease',
          boxShadow: tilt.isHovered
            ? isFlagship
              ? `0 26px 50px -14px rgba(180, 105, 188, 0.42), 0 5px 0 0 ${edgeColor}, 0 0 0 1.5px rgba(252, 92, 125, 0.55)`
              : `0 22px 44px -14px rgba(15, 23, 42, 0.24), 0 5px 0 0 ${edgeColor}, 0 0 0 1.5px ${ringColor}`
            : isFlagship
              ? `0 16px 32px -12px rgba(180, 105, 188, 0.28), 0 4px 0 0 ${edgeColor}, 0 0 0 1.5px rgba(180, 105, 188, 0.4)`
              : `0 12px 26px -10px rgba(15, 23, 42, 0.12), 0 4px 0 0 ${edgeColor}, 0 0 0 1px rgba(203, 213, 225, 0.9)`,
        };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={transformStyle}
      className={`relative rounded-[24px] bg-white will-change-transform ${className}`}
    >
      {depthMode !== 'flat' && (
        <div
          className="pointer-events-none absolute inset-0 z-30 rounded-[24px] transition-opacity duration-300"
          style={{
            opacity: tilt.isHovered ? 0.24 : 0,
            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 58%)`,
          }}
        />
      )}
      {children}
    </article>
  );
}

export function SublimePartnerCard({
  centre,
  preferredDivisionId = 'all',
  depthMode = 'soft',
  matchBadge,
  serviceName,
  rateCard,
  onExpandMap,
  onOpenPrep,
  onOpenBooking,
}: {
  centre: CertifiedPartner;
  preferredDivisionId?: CertifiedDivisionId | 'all';
  depthMode?: PartnerDepthMode;
  matchBadge?: string;
  serviceName?: string;
  rateCard?: RateCardSummary;
  onExpandMap: (partner: CertifiedPartner) => void;
  onOpenPrep: (prepKey: PrepKey) => void;
  onOpenBooking: (item: BookingModalItem) => void;
}) {
  const services = useMemo(() => centre.services || [], [centre.services]);
  const [selectedDivisionId, setSelectedDivisionId] = useState<CertifiedDivisionId>(() => {
    if (preferredDivisionId !== 'all') {
      const match = services.find((s) => s.divisionId === preferredDivisionId);
      if (match) return match.divisionId;
    }
    return services[0]?.divisionId || 'blood-testing';
  });

  const [copiedAddr, setCopiedAddr] = useState(false);
  const [mapVisible, setMapVisible] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el || mapVisible) return;
    if (typeof IntersectionObserver === 'undefined') {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- fallback when IntersectionObserver unavailable
      setMapVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMapVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [mapVisible]);

  useEffect(() => {
    if (preferredDivisionId !== 'all') {
      const match = services.find((s) => s.divisionId === preferredDivisionId);
      if (match) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- sync preferred division prop into local tab state
        setSelectedDivisionId(match.divisionId);
        return;
      }
    }
    if (!services.some((s) => s.divisionId === selectedDivisionId) && services[0]) {
      setSelectedDivisionId(services[0].divisionId);
    }
  }, [preferredDivisionId, services, selectedDivisionId]);

  const activeService =
    services.find((s) => s.divisionId === selectedDivisionId) || services[0];

  const themeKey = centre.isFlagship
    ? 'flagship'
    : activeService?.divisionId || 'blood-testing';
  const theme = SUBLIME_DIVISION_THEMES[themeKey] || SUBLIME_DIVISION_THEMES.flagship;

  const unitLabel = centre.isFlagship
    ? 'Kharghar Flagship Main Center (Sector 15)'
    : centre.partnerName;

  const handleCopyAddress = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`Henotic Diagnostics — ${unitLabel}, ${centre.address}`);
      setCopiedAddr(true);
      setTimeout(() => setCopiedAddr(false), 1800);
    }
  };

  return (
    <Tactile3DCard
      depthMode={depthMode}
      edgeColor={theme.edgeColor}
      ringColor={theme.ringColor}
      isFlagship={centre.isFlagship}
      className="flex flex-col justify-between overflow-hidden"
    >
      <div>
        {/* 1. SUBLIME GRADIENT HEADER BAND (DOMINANT HENOTIC DIAGNOSTICS BRANDING) */}
        <div className={`relative overflow-hidden ${theme.headerBg} px-5 pt-4 pb-4 text-white`}>
          <div className="pointer-events-none absolute inset-0 bg-slate-950/15" />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.09]"
            style={{
              backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
              backgroundSize: '14px 14px',
            }}
          />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/25 bg-slate-950/35 px-2.5 py-0.5 font-mono text-[10.5px] font-bold tracking-wide text-white backdrop-blur-sm">
                  <MapPin className="h-3 w-3 text-amber-300" />
                  PIN {centre.pincode}
                </span>
                <span className="max-w-[140px] truncate rounded-lg bg-white/18 px-2 py-0.5 text-[10.5px] font-bold text-white/95 backdrop-blur-sm">
                  {centre.locality}
                </span>
              </div>

              {centre.isFlagship ? (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-300 px-2.5 py-0.5 text-[10px] font-black tracking-wide text-slate-950 shadow-sm">
                  <Award className="h-3 w-3" />
                  FLAGSHIP HUB
                </span>
              ) : centre.is24x7 ? (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-300/40 bg-emerald-500/25 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide text-emerald-100 backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" />
                  24×7 OPEN
                </span>
              ) : (
                <span className="shrink-0 rounded-full border border-white/25 bg-white/15 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide text-white backdrop-blur-sm">
                  CORE CENTER
                </span>
              )}
            </div>

            <p className="mt-2.5 text-[10px] font-black tracking-[0.16em] text-amber-200 uppercase">
              {centre.isFlagship
                ? 'HENOTIC DIAGNOSTICS · FLAGSHIP MAIN CENTER'
                : 'HENOTIC DIAGNOSTICS · CORE DIAGNOSTIC CENTER'}
            </p>

            <h3 className="mt-0.5 flex items-center gap-1.5 text-xl sm:text-[22px] leading-tight font-black tracking-tight text-white drop-shadow-xs">
              <ShieldCheck className="h-5 w-5 shrink-0 text-amber-300" />
              <span>Henotic Diagnostics</span>
            </h3>

            <p className="mt-1 text-[13.5px] sm:text-sm leading-snug font-extrabold text-amber-100">
              {unitLabel}
            </p>

            <p className="mt-1 line-clamp-1 text-[11px] font-medium text-white/85">
              {matchBadge ? `${matchBadge} · ` : ''}
              {activeService?.divisionTitle}
            </p>
          </div>
        </div>

        {/* 2. RATE CARD STRIP + CERTIFIED MODALITIES */}
        <div className="border-b border-slate-100 bg-slate-50/85 px-5 py-3">
          {rateCard && (
            <div className="mb-2.5 flex items-center justify-between gap-2 rounded-xl border border-pink-200/80 bg-gradient-to-r from-pink-50/90 via-white to-indigo-50/80 px-3 py-2 shadow-2xs">
              <div className="min-w-0">
                <p className="truncate text-[10px] font-black tracking-wider text-[#86368f] uppercase">
                  {serviceName ? `${serviceName} Rate` : 'Henotic Official Tariff'}
                </p>
                <p className="text-[11px] font-bold text-slate-600">
                  Direct Core Center Tariff
                </p>
              </div>
              <div className="shrink-0 text-right">
                <div className="flex items-baseline justify-end gap-1.5">
                  <span className="text-base font-black text-slate-900">
                    ₹{rateCard.henoticPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400 line-through">
                    ₹{rateCard.marketPrice.toLocaleString('en-IN')}
                  </span>
                </div>
                <span className="inline-block rounded-md bg-emerald-100 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-800">
                  Save {rateCard.savings}%
                </span>
              </div>
            </div>
          )}

          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span className="text-[10px] font-extrabold tracking-wider text-slate-500 uppercase">
              Certified Modalities
            </span>
            {services.length > 1 && (
              <span className="text-[10px] font-semibold text-[#86368f]">
                Tap division for prep
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {services.map((svc) => {
              const Icon = DIVISION_ICON_MAP[svc.divisionId];
              const isActive = svc.divisionId === activeService?.divisionId;
              const svcTheme =
                SUBLIME_DIVISION_THEMES[svc.divisionId] || SUBLIME_DIVISION_THEMES.flagship;
              return (
                <button
                  key={svc.divisionId}
                  type="button"
                  onClick={() => setSelectedDivisionId(svc.divisionId)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-bold transition ${
                    isActive
                      ? svcTheme.activeChipBg
                      : `${svcTheme.badgeBg} ${svcTheme.badgeText} ${svcTheme.badgeBorder} hover:brightness-95`
                  }`}
                >
                  <Icon className="h-3 w-3 shrink-0" />
                  <span>{svc.divisionShort}</span>
                </button>
              );
            })}
          </div>

          <p className="mt-2 text-xs leading-relaxed font-medium text-slate-600">
            {centre.modalitiesText}
          </p>
        </div>

        {/* 3. ADDRESS, OPERATING HOURS & LIVE HENOTIC GOOGLE MAP IN MIDDLE */}
        <div className="space-y-3 p-5 pb-3.5">
          <div className="flex items-start justify-between gap-2">
            <p className="text-[13px] leading-relaxed font-medium text-slate-700">
              {centre.address}
            </p>
            <button
              type="button"
              onClick={handleCopyAddress}
              title="Copy Verified Address"
              aria-label="Copy Verified Address"
              className="mt-0.5 shrink-0 rounded-lg border border-slate-200 bg-slate-50 p-1.5 text-slate-500 transition hover:border-pink-300 hover:bg-pink-50 hover:text-fuchsia-800"
            >
              {copiedAddr ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/75 px-3 py-2">
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-extrabold ${
                centre.is24x7 ? 'text-emerald-700' : 'text-indigo-800'
              }`}
            >
              <Clock className="h-3.5 w-3.5 shrink-0" />
              {centre.hours}
            </span>

            <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[10.5px] font-bold text-slate-700 ring-1 ring-pink-200">
              <ShieldCheck className="h-3 w-3 text-[#86368f]" />
              Henotic Core Center
            </span>
          </div>

          <div
            ref={mapContainerRef}
            className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-inner"
          >
            <div className="pointer-events-none absolute top-2 left-2 z-10 flex items-center gap-1.5 rounded-full bg-slate-900/85 px-2.5 py-0.5 text-[10px] font-extrabold text-white backdrop-blur-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              <span>HENOTIC LIVE MAP</span>
            </div>
            <button
              type="button"
              onClick={() => onExpandMap(centre)}
              className="absolute top-2 right-2 z-10 flex items-center gap-1 rounded-lg bg-white/95 px-2 py-1 text-[10px] font-extrabold text-slate-800 shadow-sm transition hover:bg-white"
            >
              <Maximize2 className="h-3 w-3 text-[#86368f]" />
              <span>Expand</span>
            </button>

            {mapVisible ? (
              <iframe
                title="Henotic Diagnostics Google Map"
                src={HENOTIC_EMBED_MAP_URL}
                className="h-40 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="flex h-40 w-full flex-col items-center justify-center gap-1 bg-gradient-to-br from-pink-50/70 via-purple-50/70 to-indigo-50/80 text-slate-500">
                <MapPin className="h-5 w-5 text-[#86368f]" />
                <span className="font-mono text-[11px] font-bold text-slate-600">
                  HENOTIC LIVE MAP · PIN {centre.pincode}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 4. ACTION FOOTER (CALL NOW -> 08879327184, BOOK SLOT, SCAN PREP) */}
      <div className="space-y-2 border-t border-slate-100 bg-slate-50/50 px-5 pt-3 pb-4">
        <div className="grid grid-cols-2 gap-2">
          <a
            href={HENOTIC_TEL_LINK}
            aria-label={`Call Now ${HENOTIC_PHONE}`}
            title={`Call Now: ${HENOTIC_PHONE}`}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#fc5c7d] via-[#b469bc] to-[#6a82fb] py-2.5 text-xs font-extrabold text-white shadow-[0_3px_0_0_#5b46b8] transition hover:brightness-105 active:translate-y-0.5"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Call Now</span>
          </a>

          <button
            type="button"
            onClick={() =>
              onOpenBooking({
                centreTitle: `Henotic Diagnostics — ${unitLabel}`,
                pincode: centre.pincode,
                locality: centre.locality,
                address: centre.address,
                scanDefault: serviceName || activeService?.divisionShort || 'Diagnostic Investigation',
              })
            }
            className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 py-2.5 text-xs font-extrabold text-white shadow-[0_3px_0_0_#065f46] transition hover:brightness-110 active:translate-y-0.5"
          >
            <CalendarCheck className="h-3.5 w-3.5" />
            <span>Book Slot</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onOpenPrep(activeService?.prepKey || 'blood')}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2 text-[11px] font-bold text-slate-700 shadow-xs transition hover:border-pink-300 hover:text-fuchsia-900"
        >
          <FileText className="h-3.5 w-3.5 text-[#86368f]" />
          <span>Scan Prep &amp; Pre-Requisites</span>
        </button>
      </div>
    </Tactile3DCard>
  );
}

export function ExpandedMapModal({
  partner,
  onClose,
}: {
  partner: CertifiedPartner | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!partner) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [partner, onClose]);

  if (!partner) return null;

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Henotic Diagnostics Map for ${partner.partnerName}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl overflow-hidden rounded-3xl border border-pink-200 bg-white shadow-2xl"
      >
        <div className="relative flex items-center justify-between bg-gradient-to-r from-[#fc5c7d] via-[#b469bc] to-[#6a82fb] px-6 py-4 text-white">
          <div className="pointer-events-none absolute inset-0 bg-slate-950/15" />
          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-slate-950/35 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-300">
                HENOTIC CENTRAL HUB · PIN {partner.pincode}
              </span>
              <span className="text-[11px] font-bold tracking-wider text-white/95 uppercase">
                {partner.locality} · Core Diagnostic Center
              </span>
            </div>
            <h3 className="mt-1 text-lg font-black tracking-tight text-white">
              Henotic Diagnostics
            </h3>
            <p className="text-xs font-bold text-amber-100">{partner.partnerName}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Map"
            className="relative z-10 rounded-xl bg-white/20 p-2 text-white transition hover:bg-white/30"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5">
          <iframe
            title="Henotic Diagnostics Full Live Google Map"
            src={HENOTIC_EMBED_MAP_URL}
            className="h-[420px] w-full rounded-2xl border border-slate-200"
            loading="lazy"
          />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex max-w-xl items-start gap-2 text-xs font-semibold text-slate-600">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#fc5c7d]" />
              <span>
                <strong className="text-slate-900">Henotic Diagnostics Google Map:</strong>{' '}
                {HENOTIC_MAP_QUERY}
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={HENOTIC_TEL_LINK}
                aria-label={`Call Now ${HENOTIC_PHONE}`}
                title={`Call Now: ${HENOTIC_PHONE}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#fc5c7d] via-[#b469bc] to-[#6a82fb] px-4 py-2.5 text-xs font-extrabold text-white shadow-[0_3px_0_0_#5b46b8] transition hover:brightness-105"
              >
                <Phone className="h-4 w-4" /> Call Now
              </a>
              <a
                href={HENOTIC_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-900 transition hover:bg-slate-50"
              >
                <Navigation className="h-4 w-4 text-[#6a82fb]" /> Open Henotic Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PrepProtocolModal({
  protocol,
  onClose,
}: {
  protocol: PrepProtocolData | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!protocol) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [protocol, onClose]);

  if (!protocol) return null;

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={protocol.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-3xl border border-pink-200 bg-white shadow-2xl"
      >
        <div className="relative flex items-center justify-between bg-gradient-to-r from-[#fc5c7d] via-[#b469bc] to-[#6a82fb] px-6 py-4 text-white">
          <div className="pointer-events-none absolute inset-0 bg-slate-950/15" />
          <div className="relative z-10 flex items-center gap-2.5">
            <FileText className="h-5 w-5 text-amber-300" />
            <h3 className="text-base font-extrabold">{protocol.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Pre-Requisites"
            className="relative z-10 rounded-xl bg-white/20 p-1.5 text-white transition hover:bg-white/30"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <ul className="space-y-3">
            {protocol.items.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#86368f]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-between rounded-2xl border border-pink-100 bg-pink-50/50 p-4">
            <div>
              <p className="text-[11px] font-extrabold text-[#86368f] uppercase">
                Central Support &amp; Slot Desk
              </p>
              <p className="font-mono text-sm font-black text-slate-900">{HENOTIC_PHONE}</p>
            </div>
            <a
              href={HENOTIC_TEL_LINK}
              aria-label={`Call Now ${HENOTIC_PHONE}`}
              title={`Call Now: ${HENOTIC_PHONE}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#fc5c7d] via-[#b469bc] to-[#6a82fb] px-4 py-2 text-xs font-extrabold text-white shadow-[0_3px_0_0_#5b46b8] transition hover:brightness-105"
            >
              <Phone className="h-3.5 w-3.5" />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BookingModal({
  bookingItem,
  patientForm,
  setPatientForm,
  onSubmit,
  onClose,
}: {
  bookingItem: BookingModalItem | null;
  patientForm: BookingFormState;
  setPatientForm: React.Dispatch<React.SetStateAction<BookingFormState>>;
  onSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!bookingItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [bookingItem, onClose]);

  if (!bookingItem) return null;

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Henotic Diagnostics Appointment Booking"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-3xl border border-pink-200 bg-white shadow-2xl"
      >
        <div className="relative flex items-center justify-between bg-gradient-to-r from-[#fc5c7d] via-[#b469bc] to-[#6a82fb] px-6 py-4 text-white">
          <div className="pointer-events-none absolute inset-0 bg-slate-950/15" />
          <div className="relative z-10">
            <p className="text-[10px] font-extrabold tracking-widest text-amber-300 uppercase">
              CENTRAL APPOINTMENT DESK · {HENOTIC_PHONE}
            </p>
            <h3 className="text-base font-black">Henotic Diagnostics — Book Slot</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Booking Form"
            className="relative z-10 rounded-xl bg-white/20 p-1.5 text-white transition hover:bg-white/30"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-3.5 p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div className="flex items-center gap-2">
              {bookingItem.pincode && (
                <span className="rounded bg-pink-100 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-fuchsia-900">
                  PIN {bookingItem.pincode}
                </span>
              )}
              {bookingItem.locality && (
                <span className="text-[11px] font-bold text-slate-600">
                  {bookingItem.locality}
                </span>
              )}
            </div>
            <p className="mt-1 text-xs font-extrabold text-slate-900">
              {bookingItem.centreTitle}
            </p>
            <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-500">
              {bookingItem.address}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="sublime-patient-name" className="mb-1 block text-xs font-extrabold text-slate-700">
                Patient Full Name
              </label>
              <input
                id="sublime-patient-name"
                type="text"
                required
                value={patientForm.name}
                onChange={(e) => setPatientForm({ ...patientForm, name: e.target.value })}
                placeholder="Enter Patient Full Name"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold focus:border-[#b469bc] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="sublime-patient-phone" className="mb-1 block text-xs font-extrabold text-slate-700">
                Mobile Number
              </label>
              <input
                id="sublime-patient-phone"
                type="tel"
                required
                value={patientForm.phone}
                onChange={(e) => setPatientForm({ ...patientForm, phone: e.target.value })}
                placeholder="10-digit mobile"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold focus:border-[#b469bc] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="sublime-patient-date" className="mb-1 block text-xs font-extrabold text-slate-700">
                Preferred Date
              </label>
              <input
                id="sublime-patient-date"
                type="date"
                value={patientForm.date}
                onChange={(e) => setPatientForm({ ...patientForm, date: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold focus:border-[#b469bc] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="sublime-patient-time" className="mb-1 block text-xs font-extrabold text-slate-700">
                Preferred Time
              </label>
              <input
                id="sublime-patient-time"
                type="time"
                value={patientForm.time}
                onChange={(e) => setPatientForm({ ...patientForm, time: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold focus:border-[#b469bc] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="sublime-patient-age-gender" className="mb-1 block text-xs font-extrabold text-slate-700">
              Age / Gender
            </label>
            <input
              id="sublime-patient-age-gender"
              type="text"
              value={patientForm.ageGender}
              onChange={(e) => setPatientForm({ ...patientForm, ageGender: e.target.value })}
              placeholder="e.g. 42Y / Female"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold focus:border-[#b469bc] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="sublime-patient-scan" className="mb-1 block text-xs font-extrabold text-slate-700">
              Required Test / Scan
            </label>
            <input
              id="sublime-patient-scan"
              type="text"
              required
              value={patientForm.scanName}
              onChange={(e) => setPatientForm({ ...patientForm, scanName: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold focus:border-[#b469bc] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <button
              type="submit"
              className="w-full rounded-2xl bg-emerald-600 py-3 text-sm font-extrabold text-white shadow-[0_4px_0_0_#065f46] transition hover:bg-emerald-500"
            >
              Send Booking to WhatsApp ({HENOTIC_PHONE})
            </button>
            <a
              href={HENOTIC_TEL_LINK}
              aria-label={`Call Now ${HENOTIC_PHONE}`}
              title={`Call Now: ${HENOTIC_PHONE}`}
              className="flex w-full items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#fc5c7d] via-[#b469bc] to-[#6a82fb] py-2.5 text-xs font-extrabold text-white shadow-[0_4px_0_0_#5b46b8]"
            >
              <Phone className="h-3.5 w-3.5" /> Call Now
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
