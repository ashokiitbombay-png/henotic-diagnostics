'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Award,
  Brain,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  FileText,
  HeartPulse,
  Layers,
  MapPin,
  Maximize2,
  Microscope,
  Navigation,
  Phone,
  Radiation,
  RotateCcw,
  Scan,
  Search,
  ShieldCheck,
  Stethoscope,
  X,
} from 'lucide-react';
import {
  DIVISION_META,
  HENOTIC_PHONE,
  HENOTIC_TEL_LINK,
  HENOTIC_WA_LINK,
  PARTNER_TIERS,
  PREP_PROTOCOLS,
  type CertifiedDivisionId,
  type CertifiedPartner,
  type PrepKey,
} from '@/config/certified-partners';

const ICON_BY_DIVISION: Record<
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

const DIVISION_BADGE_COLORS: Record<
  CertifiedDivisionId | 'flagship',
  {
    headerBg: string;
    badgeBg: string;
    badgeText: string;
    badgeBorder: string;
    activeChipBg: string;
  }
> = {
  flagship: {
    headerBg: 'bg-gradient-to-br from-[#1e1b4b] via-[#312e81] to-[#4338ca]',
    badgeBg: 'bg-indigo-50',
    badgeText: 'text-indigo-800',
    badgeBorder: 'border-indigo-200',
    activeChipBg: 'bg-indigo-600 text-white border-indigo-600 shadow-sm',
  },
  'blood-testing': {
    headerBg: 'bg-gradient-to-br from-[#1e3a8a] via-[#2563eb] to-[#0284c7]',
    badgeBg: 'bg-blue-50',
    badgeText: 'text-blue-800',
    badgeBorder: 'border-blue-200',
    activeChipBg: 'bg-blue-600 text-white border-blue-600 shadow-sm',
  },
  'sonography-services': {
    headerBg: 'bg-gradient-to-br from-[#115e59] via-[#0f766e] to-[#0284c7]',
    badgeBg: 'bg-teal-50',
    badgeText: 'text-teal-800',
    badgeBorder: 'border-teal-200',
    activeChipBg: 'bg-teal-600 text-white border-teal-600 shadow-sm',
  },
  'pet-nuclear-medicine': {
    headerBg: 'bg-gradient-to-br from-[#92400e] via-[#c2410c] to-[#be123c]',
    badgeBg: 'bg-amber-50',
    badgeText: 'text-amber-900',
    badgeBorder: 'border-amber-200',
    activeChipBg: 'bg-amber-600 text-white border-amber-600 shadow-sm',
  },
  'mri-ct-services': {
    headerBg: 'bg-gradient-to-br from-[#1e3a8a] via-[#3730a3] to-[#5b21b6]',
    badgeBg: 'bg-indigo-50',
    badgeText: 'text-indigo-900',
    badgeBorder: 'border-indigo-200',
    activeChipBg: 'bg-indigo-600 text-white border-indigo-600 shadow-sm',
  },
  'cardiology-services': {
    headerBg: 'bg-gradient-to-br from-[#9f1239] via-[#be123c] to-[#7e22ce]',
    badgeBg: 'bg-rose-50',
    badgeText: 'text-rose-900',
    badgeBorder: 'border-rose-200',
    activeChipBg: 'bg-rose-600 text-white border-rose-600 shadow-sm',
  },
  'neuro-investigations': {
    headerBg: 'bg-gradient-to-br from-[#4c1d95] via-[#6d28d9] to-[#3730a3]',
    badgeBg: 'bg-violet-50',
    badgeText: 'text-violet-900',
    badgeBorder: 'border-violet-200',
    activeChipBg: 'bg-violet-600 text-white border-violet-600 shadow-sm',
  },
  'specialist-hospital': {
    headerBg: 'bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0e7490]',
    badgeBg: 'bg-cyan-50',
    badgeText: 'text-cyan-900',
    badgeBorder: 'border-cyan-200',
    activeChipBg: 'bg-cyan-700 text-white border-cyan-700 shadow-sm',
  },
};

const VIEW_MODES = [
  { id: 'pincode', label: 'By Pincode', icon: MapPin },
  { id: 'location', label: 'By Location', icon: Compass },
  { id: 'specialty', label: 'By Specialty', icon: Layers },
] as const;

interface CityPartnerDirectoryProps {
  partners: CertifiedPartner[];
  cityName: string;
  citySlug: string;
}

interface BookingSelection {
  centreTitle: string;
  pincode: string;
  locality: string;
  address: string;
  scanDefault: string;
}

export default function CityPartnerDirectory({
  partners,
  cityName,
  citySlug,
}: CityPartnerDirectoryProps) {
  const [viewMode, setViewMode] = useState<'pincode' | 'location' | 'specialty'>('pincode');
  const [selectedSection, setSelectedSection] = useState<'all' | CertifiedDivisionId>('all');
  const [selectedTier, setSelectedTier] = useState<string>('All Tiers');
  const [selectedPincode, setSelectedPincode] = useState<string>('all');
  const [selectedLocality, setSelectedLocality] = useState<string>('all');
  const [only24x7, setOnly24x7] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activePrepKey, setActivePrepKey] = useState<PrepKey | null>(null);
  const [expandedPartner, setExpandedPartner] = useState<CertifiedPartner | null>(null);
  const [bookingItem, setBookingItem] = useState<BookingSelection | null>(null);
  const [patientForm, setPatientForm] = useState({
    name: '',
    ageGender: '',
    scanName: '',
    date: '',
    time: '10:30 AM',
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePrepKey(null);
        setExpandedPartner(null);
        setBookingItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const pincodeChips = useMemo(() => {
    const map = new Map<string, { pincode: string; localities: Set<string>; count: number }>();
    for (const p of partners) {
      if (!map.has(p.pincode)) {
        map.set(p.pincode, { pincode: p.pincode, localities: new Set(), count: 0 });
      }
      const entry = map.get(p.pincode)!;
      entry.localities.add(p.locality);
      entry.count += 1;
    }
    return Array.from(map.values()).map((entry) => {
      const locs = Array.from(entry.localities);
      const areaLabel =
        locs.length <= 2 ? locs.join(' & ') : `${locs[0]}, ${locs[1]} +${locs.length - 2}`;
      return { pincode: entry.pincode, areaLabel, localities: locs, count: entry.count };
    });
  }, [partners]);

  const localityChips = useMemo(() => {
    const map = new Map<string, { locality: string; count: number }>();
    for (const p of partners) {
      if (!map.has(p.locality)) {
        map.set(p.locality, { locality: p.locality, count: 0 });
      }
      map.get(p.locality)!.count += 1;
    }
    return Array.from(map.values());
  }, [partners]);

  const filteredPartners = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return partners.filter((partner) => {
      if (selectedTier !== 'All Tiers' && partner.partnerTier !== selectedTier) return false;
      if (only24x7 && !partner.is24x7) return false;
      if (
        selectedSection !== 'all' &&
        !partner.services.some((s) => s.divisionId === selectedSection)
      ) {
        return false;
      }
      if (viewMode === 'pincode' && selectedPincode !== 'all' && partner.pincode !== selectedPincode) {
        return false;
      }
      if (viewMode === 'location' && selectedLocality !== 'all' && partner.locality !== selectedLocality) {
        return false;
      }
      if (!q) return true;
      return (
        String(partner.masterId) === q.replace(/^#/, '') ||
        partner.pincode.toLowerCase().includes(q) ||
        partner.locality.toLowerCase().includes(q) ||
        partner.partnerName.toLowerCase().includes(q) ||
        partner.partnerTier.toLowerCase().includes(q) ||
        partner.modalitiesText.toLowerCase().includes(q) ||
        partner.address.toLowerCase().includes(q)
      );
    });
  }, [
    partners,
    selectedTier,
    only24x7,
    selectedSection,
    viewMode,
    selectedPincode,
    selectedLocality,
    searchQuery,
  ]);

  const groupedByPincode = useMemo(() => {
    return pincodeChips
      .map((chip) => {
        const centres = filteredPartners.filter((p) => p.pincode === chip.pincode);
        if (centres.length === 0) return null;
        return { ...chip, centres };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [pincodeChips, filteredPartners]);

  const groupedByLocality = useMemo(() => {
    return localityChips
      .map((chip) => {
        const centres = filteredPartners.filter((p) => p.locality === chip.locality);
        if (centres.length === 0) return null;
        const pincodes = Array.from(new Set(centres.map((c) => c.pincode)));
        return { ...chip, pincodes, centres };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [localityChips, filteredPartners]);

  const groupedBySpecialty = useMemo(() => {
    return DIVISION_META.filter((d) => selectedSection === 'all' || d.id === selectedSection)
      .map((div) => {
        const centres = filteredPartners.filter((p) =>
          p.services.some((s) => s.divisionId === div.id)
        );
        if (centres.length === 0) return null;
        return { ...div, centres };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [filteredPartners, selectedSection]);

  const resetFilters = () => {
    setSelectedSection('all');
    setSelectedTier('All Tiers');
    setSelectedPincode('all');
    setSelectedLocality('all');
    setOnly24x7(false);
    setSearchQuery('');
  };

  const hasActiveFilters =
    selectedSection !== 'all' ||
    selectedTier !== 'All Tiers' ||
    selectedPincode !== 'all' ||
    selectedLocality !== 'all' ||
    only24x7 ||
    searchQuery.trim() !== '';

  const copyAddress = (partner: CertifiedPartner) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${partner.partnerName}, ${partner.address}`);
      setCopiedId(partner.id);
      setTimeout(() => setCopiedId(null), 1800);
    }
  };

  const handleOpenBooking = (partner: CertifiedPartner) => {
    const defaultScan =
      (selectedSection !== 'all'
        ? partner.services.find((s) => s.divisionId === selectedSection)?.divisionShort
        : partner.services[0]?.divisionShort) || 'Diagnostic Investigation';
    setPatientForm((prev) => ({ ...prev, scanName: defaultScan }));
    setBookingItem({
      centreTitle: partner.partnerName,
      pincode: partner.pincode,
      locality: partner.locality,
      address: partner.address,
      scanDefault: defaultScan,
    });
  };

  const handleSendBookingWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingItem) return;
    const message = [
      `HENOTIC DIAGNOSTICS — ${cityName.toUpperCase()} PARTNER CENTRE APPOINTMENT`,
      `Partner Centre: ${bookingItem.centreTitle}`,
      `Pincode / Area: PIN ${bookingItem.pincode} (${bookingItem.locality})`,
      `Address: ${bookingItem.address}`,
      `Scan / Test: ${patientForm.scanName || bookingItem.scanDefault}`,
      `Patient Name: ${patientForm.name || 'Patient'}`,
      `Age / Gender: ${patientForm.ageGender || 'Adult'}`,
      `Preferred Date: ${patientForm.date || 'Earliest Slot'}`,
      `Central Helpline: ${HENOTIC_PHONE}`,
    ].join('\n');

    window.open(
      `${HENOTIC_WA_LINK}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setBookingItem(null);
  };

  if (partners.length === 0) return null;

  const activePrepProtocol = activePrepKey ? PREP_PROTOCOLS[activePrepKey] : null;

  return (
    <section
      id={`city-partners-${citySlug}`}
      aria-label={`Certified partner centres in ${cityName}`}
      className="py-16 md:py-20 px-4 md:px-8 bg-[#f4f6fc] border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 font-extrabold text-xs tracking-widest uppercase mb-3">
            <Building2 size={14} />
            {partners.length} Certified Partner Centres · {pincodeChips.length} Verified Pincodes
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
            Certified Diagnostic Partner Directory in {cityName}
          </h2>
          <p className="text-slate-600 font-medium mt-3 max-w-3xl mx-auto text-sm md:text-base">
            Filter {cityName} flagship, B2B certified, hospital &amp; specialist partner centers by postal PIN code, locality, or modality. Unified booking helpline:{' '}
            <a href={HENOTIC_TEL_LINK} className="font-extrabold text-indigo-700 hover:underline">
              {HENOTIC_PHONE}
            </a>
            .
          </p>
        </div>

        {/* FILTER COMMAND DECK */}
        <div className="rounded-3xl border border-indigo-100 bg-white p-4 sm:p-5 shadow-sm mb-8 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-extrabold tracking-wider text-slate-400 uppercase">
                View:
              </span>
              <div className="inline-flex rounded-2xl border border-slate-200 bg-slate-100 p-1">
                {VIEW_MODES.map((mode) => {
                  const ModeIcon = mode.icon;
                  const active = viewMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setViewMode(mode.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                        active
                          ? 'bg-gradient-to-r from-[#312e81] to-[#4338ca] text-white shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <ModeIcon className="h-3.5 w-3.5" />
                      <span>{mode.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOnly24x7((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition ${
                only24x7
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>24×7 Open Only</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-extrabold tracking-wider text-slate-400 uppercase mr-1">
              Tier:
            </span>
            {PARTNER_TIERS.map((tier) => {
              const active = selectedTier === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setSelectedTier(active ? 'All Tiers' : tier)}
                  className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1 text-[11px] font-bold transition ${
                    active
                      ? 'border-indigo-700 bg-indigo-700 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300'
                  }`}
                >
                  <ShieldCheck className="h-3 w-3" />
                  <span>{tier}</span>
                </button>
              );
            })}
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-indigo-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${cityName} partners by PIN (${pincodeChips
                .slice(0, 3)
                .map((c) => c.pincode)
                .join(', ')}), locality, partner name, or modality (MRI, CT, PET-CT, DEXA, FibroScan)...`}
              className="w-full rounded-2xl border-2 border-slate-200 bg-slate-50/80 py-2.5 pr-10 pl-11 text-sm font-semibold text-slate-900 placeholder-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {viewMode === 'pincode' && (
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setSelectedPincode('all')}
                className={`shrink-0 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition ${
                  selectedPincode === 'all'
                    ? 'border-indigo-700 bg-indigo-700 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
                }`}
              >
                All PINs ({partners.length})
              </button>
              {pincodeChips.map((chip) => {
                const active = selectedPincode === chip.pincode;
                return (
                  <button
                    key={chip.pincode}
                    type="button"
                    onClick={() => setSelectedPincode(active ? 'all' : chip.pincode)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                      active
                        ? 'border-indigo-700 bg-indigo-700 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300'
                    }`}
                  >
                    <span className={`font-mono ${active ? 'text-amber-300' : 'text-indigo-700'}`}>
                      {chip.pincode}
                    </span>
                    <span>· {chip.areaLabel}</span>
                    <span className="rounded px-1 text-[10px] bg-black/10">{chip.count}</span>
                  </button>
                );
              })}
            </div>
          )}

          {viewMode === 'location' && (
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setSelectedLocality('all')}
                className={`shrink-0 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition ${
                  selectedLocality === 'all'
                    ? 'border-indigo-700 bg-indigo-700 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
                }`}
              >
                All Localities ({partners.length})
              </button>
              {localityChips.map((chip) => {
                const active = selectedLocality === chip.locality;
                return (
                  <button
                    key={chip.locality}
                    type="button"
                    onClick={() => setSelectedLocality(active ? 'all' : chip.locality)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                      active
                        ? 'border-indigo-700 bg-indigo-700 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300'
                    }`}
                  >
                    <span>{chip.locality}</span>
                    <span className="rounded px-1 text-[10px] bg-black/10">{chip.count}</span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex gap-1.5 overflow-x-auto border-t border-slate-100 pt-3 pb-1">
            <button
              type="button"
              onClick={() => setSelectedSection('all')}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition ${
                selectedSection === 'all'
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
              }`}
            >
              <Stethoscope className="h-3.5 w-3.5" />
              <span>All Specialties</span>
            </button>
            {DIVISION_META.map((sec) => {
              const Icon = ICON_BY_DIVISION[sec.id];
              const count = partners.filter((p) =>
                p.services.some((s) => s.divisionId === sec.id)
              ).length;
              if (count === 0) return null;
              const active = selectedSection === sec.id;
              const palette = DIVISION_BADGE_COLORS[sec.id];
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setSelectedSection(active ? 'all' : sec.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                    active
                      ? palette.activeChipBg
                      : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{sec.shortLabel}</span>
                  <span className="rounded px-1 text-[10px] bg-black/10">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-slate-50 px-3.5 py-2 text-xs">
            <span className="font-semibold text-slate-600">
              Showing <strong className="text-indigo-700">{filteredPartners.length}</strong> of{' '}
              <strong>{partners.length}</strong> certified partner centers in {cityName}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-extrabold text-indigo-700 ring-1 ring-indigo-200 hover:bg-indigo-50"
              >
                <RotateCcw className="h-3 w-3" /> Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* RESULTS */}
        {filteredPartners.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-white p-10 text-center">
            <MapPin className="mx-auto h-10 w-10 text-slate-400" />
            <h3 className="mt-2 text-lg font-extrabold text-slate-900">
              No matching partners in {cityName}
            </h3>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-extrabold text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Show All {partners.length} Centres
            </button>
          </div>
        ) : viewMode === 'pincode' ? (
          <div className="space-y-10">
            {groupedByPincode.map((group) => (
              <div key={group.pincode}>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="rounded-xl bg-[#1e1b4b] px-3 py-1.5 font-mono text-sm font-black text-amber-300">
                      PIN {group.pincode}
                    </span>
                    <div>
                      <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                        {group.areaLabel}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500">
                        {group.centres.length}{' '}
                        {group.centres.length === 1 ? 'Partner Centre' : 'Partner Centres'}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {group.centres.map((partner) => (
                    <CityPartnerCard
                      key={partner.id}
                      partner={partner}
                      copiedId={copiedId}
                      onCopyAddress={copyAddress}
                      onOpenMap={setExpandedPartner}
                      onOpenPrep={(k) => setActivePrepKey(k)}
                      onOpenBooking={handleOpenBooking}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : viewMode === 'location' ? (
          <div className="space-y-10">
            {groupedByLocality.map((group) => (
              <div key={group.locality}>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-indigo-100 pb-2.5">
                  <div className="flex items-center gap-2">
                    <Compass className="h-5 w-5 text-indigo-600" />
                    <h3 className="text-lg font-extrabold text-slate-900">{group.locality}</h3>
                    <span className="rounded-lg bg-slate-200/70 px-2 py-0.5 text-xs font-bold text-slate-700">
                      {group.centres.length} {group.centres.length === 1 ? 'Centre' : 'Centres'}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.pincodes.map((pin) => (
                      <span
                        key={pin}
                        className="rounded-lg border border-indigo-200 bg-indigo-50 px-2 py-0.5 font-mono text-xs font-extrabold text-indigo-800"
                      >
                        PIN {pin}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {group.centres.map((partner) => (
                    <CityPartnerCard
                      key={partner.id}
                      partner={partner}
                      copiedId={copiedId}
                      onCopyAddress={copyAddress}
                      onOpenMap={setExpandedPartner}
                      onOpenPrep={(k) => setActivePrepKey(k)}
                      onOpenBooking={handleOpenBooking}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-10">
            {groupedBySpecialty.map((section) => {
              const SectionIcon = ICON_BY_DIVISION[section.id];
              const palette = DIVISION_BADGE_COLORS[section.id];
              return (
                <div key={section.id}>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-white p-4 shadow-xs">
                    <div>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-[10px] font-black uppercase ${palette.badgeBg} ${palette.badgeText} ${palette.badgeBorder}`}
                      >
                        <SectionIcon className="h-3.5 w-3.5" />
                        {section.badge}
                      </span>
                      <h3 className="mt-1.5 text-lg sm:text-xl font-extrabold text-slate-900">
                        {section.title} ({section.centres.length})
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActivePrepKey(section.prepKey)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-extrabold text-slate-700 hover:bg-slate-100"
                    >
                      <FileText className="h-3.5 w-3.5 text-indigo-600" />
                      <span>Pre-Requisites</span>
                    </button>
                  </div>
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {section.centres.map((partner) => (
                      <CityPartnerCard
                        key={`${section.id}-${partner.id}`}
                        partner={partner}
                        copiedId={copiedId}
                        onCopyAddress={copyAddress}
                        onOpenMap={setExpandedPartner}
                        onOpenPrep={(k) => setActivePrepKey(k)}
                        onOpenBooking={handleOpenBooking}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* PREP MODAL */}
      {activePrepProtocol && (
        <div
          onClick={() => setActivePrepKey(null)}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-3xl border border-indigo-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-[#1e1b4b] to-[#4338ca] px-6 py-4 text-white">
              <h3 className="text-base font-extrabold">{activePrepProtocol.title}</h3>
              <button
                type="button"
                onClick={() => setActivePrepKey(null)}
                aria-label="Close Pre-Requisites"
                className="rounded-xl bg-white/20 p-1.5 text-white hover:bg-white/30"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              {activePrepProtocol.items.map((item, i) => (
                <div key={i} className="flex items-start gap-2.5 text-sm font-medium text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MAP MODAL */}
      {expandedPartner && (
        <div
          onClick={() => setExpandedPartner(null)}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl overflow-hidden rounded-3xl border border-indigo-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-[#1e1b4b] to-[#4338ca] px-6 py-4 text-white">
              <div>
                <span className="font-mono text-xs font-bold text-amber-300">
                  PIN {expandedPartner.pincode} · {expandedPartner.locality}
                </span>
                <h3 className="text-lg font-extrabold">{expandedPartner.partnerName}</h3>
              </div>
              <button
                type="button"
                onClick={() => setExpandedPartner(null)}
                aria-label="Close Map"
                className="rounded-xl bg-white/20 p-1.5 text-white hover:bg-white/30"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <iframe
                title={`${expandedPartner.partnerName} Live Map`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  expandedPartner.mapQuery
                )}&t=m&z=15&ie=UTF8&iwloc=&output=embed`}
                className="h-[380px] w-full rounded-2xl border border-slate-200"
                loading="lazy"
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold text-slate-600 max-w-lg">
                  {expandedPartner.address}
                </p>
                <a
                  href={expandedPartner.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-extrabold text-white"
                >
                  <Navigation className="h-4 w-4" /> Navigate in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BOOKING MODAL */}
      {bookingItem && (
        <div
          onClick={() => setBookingItem(null)}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md overflow-hidden rounded-3xl border border-indigo-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-[#1e1b4b] to-[#4338ca] px-6 py-4 text-white">
              <div>
                <p className="text-[10px] font-extrabold text-amber-300 uppercase">
                  CENTRAL DESK · {HENOTIC_PHONE}
                </p>
                <h3 className="text-base font-extrabold">Book Partner Appointment</h3>
              </div>
              <button
                type="button"
                onClick={() => setBookingItem(null)}
                aria-label="Close Booking Modal"
                className="rounded-xl bg-white/20 p-1.5 text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSendBookingWhatsApp} className="space-y-3 p-6">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs">
                <span className="font-mono font-bold text-indigo-700">PIN {bookingItem.pincode}</span>{' '}
                · {bookingItem.locality}
                <div className="font-extrabold text-slate-900 mt-0.5">{bookingItem.centreTitle}</div>
              </div>
              <input
                type="text"
                required
                placeholder="Patient Full Name"
                value={patientForm.name}
                onChange={(e) => setPatientForm({ ...patientForm, name: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold"
              />
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="text"
                  placeholder="Age / Gender"
                  value={patientForm.ageGender}
                  onChange={(e) => setPatientForm({ ...patientForm, ageGender: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold"
                />
                <input
                  type="date"
                  value={patientForm.date}
                  onChange={(e) => setPatientForm({ ...patientForm, date: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold"
                />
              </div>
              <input
                type="text"
                required
                value={patientForm.scanName}
                onChange={(e) => setPatientForm({ ...patientForm, scanName: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold"
              />
              <button
                type="submit"
                className="w-full rounded-2xl bg-emerald-600 py-3 text-sm font-extrabold text-white"
              >
                Confirm via WhatsApp ({HENOTIC_PHONE})
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

function CityPartnerCard({
  partner,
  copiedId,
  onCopyAddress,
  onOpenMap,
  onOpenPrep,
  onOpenBooking,
}: {
  partner: CertifiedPartner;
  copiedId: string | null;
  onCopyAddress: (p: CertifiedPartner) => void;
  onOpenMap: (p: CertifiedPartner) => void;
  onOpenPrep: (prepKey: PrepKey) => void;
  onOpenBooking: (p: CertifiedPartner) => void;
}) {
  const firstDiv = partner.services[0]?.divisionId || 'blood-testing';
  const palette = DIVISION_BADGE_COLORS[partner.isFlagship ? 'flagship' : firstDiv];

  return (
    <article className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition">
      <div>
        <div className={`${palette.headerBg} px-5 py-4 text-white`}>
          <div className="flex items-center justify-between gap-2 text-[10px] font-bold mb-2">
            <span className="rounded-lg bg-black/30 px-2 py-0.5 font-mono">
              PIN {partner.pincode} · {partner.locality}
            </span>
            {partner.isFlagship ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-300 px-2 py-0.5 font-black text-slate-950">
                <Award className="h-3 w-3" /> FLAGSHIP
              </span>
            ) : partner.is24x7 ? (
              <span className="rounded-full bg-emerald-500/30 border border-emerald-300/40 px-2 py-0.5 font-extrabold text-emerald-100">
                24×7 OPEN
              </span>
            ) : (
              <span className="rounded-full bg-white/15 px-2 py-0.5 font-bold">
                #{partner.masterId}
              </span>
            )}
          </div>
          <p className="text-[10px] font-bold tracking-wider text-amber-200/90 uppercase">
            {partner.partnerTier}
          </p>
          <h3 className="mt-0.5 text-base font-extrabold leading-snug text-white">
            {partner.partnerName}
          </h3>
        </div>

        <div className="p-4 space-y-2.5 text-xs">
          <div className="flex flex-wrap gap-1">
            {partner.services.map((svc) => {
              const Icon = ICON_BY_DIVISION[svc.divisionId];
              const sPalette = DIVISION_BADGE_COLORS[svc.divisionId];
              return (
                <button
                  key={svc.divisionId}
                  type="button"
                  onClick={() => onOpenPrep(svc.prepKey)}
                  className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10.5px] font-bold ${sPalette.badgeBg} ${sPalette.badgeText} ${sPalette.badgeBorder}`}
                >
                  <Icon className="h-3 w-3" />
                  <span>{svc.divisionShort}</span>
                </button>
              );
            })}
          </div>

          <p className="font-semibold text-slate-700 leading-relaxed">{partner.modalitiesText}</p>

          <div className="flex items-start justify-between gap-2 pt-1 border-t border-slate-100">
            <p className="text-slate-600 leading-relaxed">{partner.address}</p>
            <button
              type="button"
              onClick={() => onCopyAddress(partner)}
              aria-label="Copy address"
              className="shrink-0 rounded-lg border border-slate-200 bg-slate-50 p-1.5 text-slate-500 hover:text-indigo-700"
            >
              {copiedId === partner.id ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-emerald-700">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {partner.hours}
            </span>
            <button
              type="button"
              onClick={() => onOpenMap(partner)}
              className="inline-flex items-center gap-1 text-indigo-700 hover:underline"
            >
              <Maximize2 className="h-3 w-3" /> Map
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 border-t border-slate-100 bg-slate-50/70 px-4 py-3 text-[11px] font-extrabold">
        <a
          href={HENOTIC_TEL_LINK}
          className="flex items-center justify-center gap-1 rounded-xl bg-indigo-600 py-2 text-white hover:bg-indigo-700"
        >
          <Phone className="h-3 w-3" /> Call
        </a>
        <button
          type="button"
          onClick={() => onOpenBooking(partner)}
          className="flex items-center justify-center gap-1 rounded-xl bg-emerald-600 py-2 text-white hover:bg-emerald-700"
        >
          <CalendarCheck className="h-3 w-3" /> Book
        </button>
        <a
          href={partner.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white py-2 text-slate-700 hover:bg-slate-100"
        >
          <Navigation className="h-3 w-3" /> Maps
        </a>
      </div>
    </article>
  );
}
