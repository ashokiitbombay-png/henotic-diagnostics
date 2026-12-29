'use client';

import React, { useMemo, useState } from 'react';
import {
  Building2,
  Clock,
  Compass,
  FileText,
  Layers,
  MapPin,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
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
  SUBLIME_GRADIENT,
  type CertifiedDivisionId,
  type CertifiedPartner,
  type PrepKey,
} from '@/config/certified-partners';
import {
  BookingModal,
  DIVISION_ICON_MAP,
  ExpandedMapModal,
  PrepProtocolModal,
  SUBLIME_DIVISION_THEMES,
  SublimePartnerCard,
  type BookingFormState,
  type BookingModalItem,
  type PartnerDepthMode,
} from './SublimePartnerCard';
import { formatPreferredTime12h, submitClientBooking } from '@/lib/booking/submit-client-booking';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
} from '@/lib/whatsapp/booking-message';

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
  const [depthMode, setDepthMode] = useState<PartnerDepthMode>('soft');

  const [activePrepKey, setActivePrepKey] = useState<PrepKey | null>(null);
  const [expandedPartner, setExpandedPartner] = useState<CertifiedPartner | null>(null);
  const [bookingItem, setBookingItem] = useState<BookingModalItem | null>(null);
  const [patientForm, setPatientForm] = useState<BookingFormState>({
    name: '',
    phone: '',
    ageGender: '',
    scanName: '',
    date: '',
    time: '10:30',
  });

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

  const handleOpenBooking = (item: BookingModalItem) => {
    setPatientForm((prev) => ({ ...prev, scanName: item.scanDefault || prev.scanName }));
    setBookingItem(item);
  };

  const handleSendBookingWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingItem) return;
    const formattedTime = formatPreferredTime12h(patientForm.time) || '10:30 AM';
    if (patientForm.phone.trim()) {
      void submitClientBooking({
        name: patientForm.name || 'Patient',
        phone: patientForm.phone,
        service: patientForm.scanName || bookingItem.scanDefault || 'Diagnostic Appointment',
        location: `${bookingItem.centreTitle} (PIN ${bookingItem.pincode}, ${bookingItem.locality}, ${cityName})`,
        date: patientForm.date || undefined,
        time: formattedTime,
        notes: patientForm.ageGender ? `Age/Gender: ${patientForm.ageGender}` : undefined,
        channel: 'partner_modal',
      });
    }
    const message = buildWhatsAppBookingMessage({
      title: `NEW ${cityName.toUpperCase()} PARTNER CENTRE BOOKING REQUEST`,
      serviceDetails: [
        { icon: '🏥', label: 'Partner Centre', value: bookingItem.centreTitle },
        { icon: '🔬', label: 'Selected Test / Scan', value: patientForm.scanName || bookingItem.scanDefault },
        { icon: '📍', label: 'Pincode / Area', value: `PIN ${bookingItem.pincode} (${bookingItem.locality})` },
        { icon: '📋', label: 'Centre Address', value: bookingItem.address },
      ],
      patientDetails: [
        { icon: '👤', label: 'Patient Name', value: patientForm.name.trim() || 'Patient' },
        { icon: '📞', label: 'Phone Number', value: patientForm.phone.trim() },
        { icon: '🩺', label: 'Age / Gender', value: patientForm.ageGender.trim() || 'Adult' },
        { icon: '📅', label: 'Preferred Date', value: patientForm.date || 'Earliest available' },
        { icon: '⏰', label: 'Preferred Time', value: formattedTime },
        { icon: '📞', label: 'Central Helpline', value: HENOTIC_PHONE },
      ],
      portalName: `${cityName} Partner Portal`,
    });

    window.open(
      buildWhatsAppSendUrl(message),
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
      className="py-16 md:py-20 px-4 md:px-8 bg-[#f4f6fc] border-t border-pink-100/80"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-gradient-to-r from-[#fc5c7d] via-[#b469bc] to-[#6a82fb] text-white font-extrabold text-xs tracking-widest uppercase mb-3 shadow-[0_3px_0_0_#5b46b8]">
            <Sparkles size={14} />
            {partners.length} Certified Partner Centres · {pincodeChips.length} Verified Pincodes
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
            Certified Diagnostic Partner Directory in {cityName}
          </h2>
          <p className="text-slate-600 font-medium mt-3 max-w-3xl mx-auto text-sm md:text-base">
            Filter {cityName} flagship, B2B certified, hospital &amp; specialist partner centers by postal PIN code, locality, or modality. Unified booking helpline:{' '}
            <a href={HENOTIC_TEL_LINK} className="font-extrabold text-[#86368f] hover:underline">
              {HENOTIC_PHONE}
            </a>
            .
          </p>
        </div>

        {/* FILTER COMMAND DECK */}
        <div className="rounded-3xl border border-pink-100 bg-white p-4 sm:p-5 shadow-[0_14px_32px_-12px_rgba(15,23,42,0.08),0_4px_0_0_#e2e8f0] mb-8 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-extrabold tracking-wider text-slate-400 uppercase">
                Segregate:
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
                          ? `${SUBLIME_GRADIENT.headerBg} text-white shadow-sm`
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

            <div className="flex flex-wrap items-center gap-2">
              <div className="hidden items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/90 p-1 md:flex">
                {(
                  [
                    { id: 'soft', label: 'Soft 3D' },
                    { id: 'deep', label: 'Deep 3D' },
                    { id: 'flat', label: '2D Flat' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setDepthMode(mode.id)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-extrabold transition ${
                      depthMode === mode.id
                        ? 'bg-gradient-to-r from-[#fc5c7d] to-[#6a82fb] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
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
                      ? 'border-transparent bg-gradient-to-r from-[#fc5c7d] to-[#6a82fb] text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-pink-300'
                  }`}
                >
                  <ShieldCheck className="h-3 w-3" />
                  <span>{tier}</span>
                </button>
              );
            })}
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#86368f]" />
            <input
              type="text"
              aria-label={`Search ${cityName} partners by PIN, locality, name, or modality`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${cityName} partners by PIN (${pincodeChips
                .slice(0, 3)
                .map((c) => c.pincode)
                .join(', ')}), locality, partner name, or modality (MRI, CT, PET-CT, DEXA, FibroScan)...`}
              className="w-full rounded-2xl border-2 border-slate-200 bg-slate-50/80 py-2.5 pr-10 pl-11 text-sm font-semibold text-slate-900 placeholder-slate-400 transition focus:border-[#b469bc] focus:bg-white focus:outline-none"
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
                    ? 'border-transparent bg-gradient-to-r from-[#fc5c7d] to-[#6a82fb] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-pink-300'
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
                        ? 'border-transparent bg-gradient-to-r from-[#fc5c7d] to-[#6a82fb] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-pink-300'
                    }`}
                  >
                    <span className={`font-mono ${active ? 'text-amber-300' : 'text-[#86368f]'}`}>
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
                    ? 'border-transparent bg-gradient-to-r from-[#fc5c7d] to-[#6a82fb] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-pink-300'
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
                        ? 'border-transparent bg-gradient-to-r from-[#fc5c7d] to-[#6a82fb] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-pink-300'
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
                  : 'border-slate-200 bg-white text-slate-700 hover:border-pink-300'
              }`}
            >
              <Stethoscope className="h-3.5 w-3.5" />
              <span>All Specialties</span>
            </button>
            {DIVISION_META.map((sec) => {
              const Icon = DIVISION_ICON_MAP[sec.id];
              const count = partners.filter((p) =>
                p.services.some((s) => s.divisionId === sec.id)
              ).length;
              if (count === 0) return null;
              const active = selectedSection === sec.id;
              const palette = SUBLIME_DIVISION_THEMES[sec.id];
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setSelectedSection(active ? 'all' : sec.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                    active
                      ? palette.activeChipBg
                      : 'border-slate-200 bg-white text-slate-700 hover:border-pink-300'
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
              Showing <strong className="text-[#86368f]">{filteredPartners.length}</strong> of{' '}
              <strong>{partners.length}</strong> certified partner centers in {cityName}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-extrabold text-[#86368f] ring-1 ring-pink-200 hover:bg-pink-50"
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
              className={`mt-4 inline-flex items-center gap-1.5 rounded-xl ${SUBLIME_GRADIENT.headerBg} px-5 py-2.5 text-xs font-extrabold text-white shadow-[0_3px_0_0_#5b46b8]`}
            >
              <RotateCcw className="h-3.5 w-3.5" /> Show All {partners.length} Centres
            </button>
          </div>
        ) : viewMode === 'pincode' ? (
          <div className="space-y-10">
            {groupedByPincode.map((group) => (
              <div key={group.pincode}>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-pink-100 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="rounded-xl bg-gradient-to-br from-[#fc5c7d] via-[#b469bc] to-[#6a82fb] px-3 py-1.5 font-mono text-sm font-black text-white shadow-[0_3px_0_0_#5b46b8]">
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
                <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                  {group.centres.map((partner) => (
                    <SublimePartnerCard
                      key={partner.id}
                      centre={partner}
                      preferredDivisionId={selectedSection}
                      depthMode={depthMode}
                      onExpandMap={setExpandedPartner}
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
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-pink-100 pb-2.5">
                  <div className="flex items-center gap-2">
                    <Compass className="h-5 w-5 text-[#86368f]" />
                    <h3 className="text-lg font-extrabold text-slate-900">{group.locality}</h3>
                    <span className="rounded-lg bg-slate-200/70 px-2 py-0.5 text-xs font-bold text-slate-700">
                      {group.centres.length} {group.centres.length === 1 ? 'Centre' : 'Centres'}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.pincodes.map((pin) => (
                      <span
                        key={pin}
                        className="rounded-lg border border-pink-200 bg-pink-50 px-2 py-0.5 font-mono text-xs font-extrabold text-fuchsia-900"
                      >
                        PIN {pin}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                  {group.centres.map((partner) => (
                    <SublimePartnerCard
                      key={partner.id}
                      centre={partner}
                      preferredDivisionId={selectedSection}
                      depthMode={depthMode}
                      onExpandMap={setExpandedPartner}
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
              const SectionIcon = DIVISION_ICON_MAP[section.id];
              const palette = SUBLIME_DIVISION_THEMES[section.id];
              return (
                <div key={section.id}>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-pink-100 bg-white p-4 shadow-xs">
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
                      <FileText className="h-3.5 w-3.5 text-[#86368f]" />
                      <span>Pre-Requisites</span>
                    </button>
                  </div>
                  <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                    {section.centres.map((partner) => (
                      <SublimePartnerCard
                        key={`${section.id}-${partner.id}`}
                        centre={partner}
                        preferredDivisionId={section.id}
                        depthMode={depthMode}
                        onExpandMap={setExpandedPartner}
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

      <ExpandedMapModal
        partner={expandedPartner}
        onClose={() => setExpandedPartner(null)}
      />
      <PrepProtocolModal
        protocol={activePrepProtocol}
        onClose={() => setActivePrepKey(null)}
      />
      <BookingModal
        bookingItem={bookingItem}
        patientForm={patientForm}
        setPatientForm={setPatientForm}
        onSubmit={handleSendBookingWhatsApp}
        onClose={() => setBookingItem(null)}
      />
    </section>
  );
}
