'use client';

import React, { useState } from 'react';
import {
  HENOTIC_PHONE,
  HENOTIC_WA_LINK,
  PREP_PROTOCOLS,
  type CertifiedDivisionId,
  type CertifiedPartner,
  type PartnerMatchType,
  type PrepKey,
  type SelectedPseoPartner,
} from '@/config/certified-partners';
import {
  BookingModal,
  ExpandedMapModal,
  PrepProtocolModal,
  SublimePartnerCard,
  type BookingFormState,
  type BookingModalItem,
  type PartnerDepthMode,
  type RateCardSummary,
} from './SublimePartnerCard';
import { formatPreferredTime12h, submitClientBooking } from '@/lib/booking/submit-client-booking';

const MATCH_LABELS: Record<PartnerMatchType, string> = {
  'exact-pincode': 'Exact PIN Match',
  'exact-locality': 'Local Hub Match',
  'regional-nearest': 'Regional Center',
  'flagship-hub': 'Flagship Hub',
};

interface PartnerCentersGridProps {
  partners: SelectedPseoPartner[];
  preferredDivisionId?: CertifiedDivisionId | 'all';
  depthMode?: PartnerDepthMode;
  serviceName?: string;
  servedPincode?: string;
  rateCard?: RateCardSummary;
}

export default function PartnerCentersGrid({
  partners,
  preferredDivisionId = 'all',
  depthMode = 'soft',
  serviceName,
  servedPincode,
  rateCard,
}: PartnerCentersGridProps) {
  const [activePrepKey, setActivePrepKey] = useState<PrepKey | null>(null);
  const [expandedPartner, setExpandedPartner] = useState<CertifiedPartner | null>(null);
  const [bookingItem, setBookingItem] = useState<BookingModalItem | null>(null);
  const [patientForm, setPatientForm] = useState<BookingFormState>({
    name: '',
    phone: '',
    ageGender: '',
    scanName: serviceName || '',
    date: '',
    time: '10:30',
  });

  const handleOpenBooking = (item: BookingModalItem) => {
    setPatientForm((prev) => ({
      ...prev,
      scanName: item.scanDefault || serviceName || prev.scanName,
    }));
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
        service: patientForm.scanName || bookingItem.scanDefault || serviceName || 'Diagnostic Appointment',
        location: `${bookingItem.centreTitle} (PIN ${bookingItem.pincode}, ${bookingItem.locality})`,
        date: patientForm.date || undefined,
        time: formattedTime,
        price: rateCard?.henoticPrice,
        notes: patientForm.ageGender ? `Age/Gender: ${patientForm.ageGender}` : undefined,
        channel: 'partner_modal',
      });
    }
    const message = [
      `HENOTIC DIAGNOSTICS — APPOINTMENT REQUEST`,
      `Center: ${bookingItem.centreTitle}`,
      `Pincode / Area: PIN ${bookingItem.pincode} (${bookingItem.locality})`,
      `Address: ${bookingItem.address}`,
      `Scan / Test: ${patientForm.scanName || bookingItem.scanDefault}`,
      `Patient Name: ${patientForm.name || 'Patient'}`,
      patientForm.phone ? `Mobile: ${patientForm.phone}` : null,
      `Age / Gender: ${patientForm.ageGender || 'Adult'}`,
      `Preferred Date: ${patientForm.date || 'Today / Earliest Slot'}`,
      `Preferred Time: ${formattedTime}`,
      `Central Booking Helpline: ${HENOTIC_PHONE}`,
    ].filter(Boolean).join('\n');

    window.open(
      `${HENOTIC_WA_LINK}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setBookingItem(null);
  };

  const activePrepProtocol = activePrepKey ? PREP_PROTOCOLS[activePrepKey] : null;

  return (
    <>
      <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
        {partners.map(({ partner, distanceKm, matchType }) => {
          const distLabel =
            matchType === 'exact-pincode'
              ? `PIN ${partner.pincode} Exact Match`
              : distanceKm !== null
                ? `${distanceKm.toFixed(1)} km${servedPincode ? ` · Serves PIN ${servedPincode}` : ''}`
                : `${MATCH_LABELS[matchType]}${servedPincode ? ` · Serves PIN ${servedPincode}` : ''}`;

          return (
            <SublimePartnerCard
              key={partner.id}
              centre={partner}
              preferredDivisionId={preferredDivisionId}
              depthMode={depthMode}
              matchBadge={distLabel}
              serviceName={serviceName}
              rateCard={rateCard}
              onExpandMap={setExpandedPartner}
              onOpenPrep={(k) => setActivePrepKey(k)}
              onOpenBooking={handleOpenBooking}
            />
          );
        })}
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
    </>
  );
}
