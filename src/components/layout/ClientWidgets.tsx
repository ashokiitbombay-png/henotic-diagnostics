"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { scheduleAfterInteractionOrDelay } from "@/lib/analytics/defer-third-party";

/**
 * 🛡️ Client Widgets — Hydration-safe wrapper for all client-only interactive widgets.
 * Moved to a Client Component because Next.js 16 Turbopack disallows
 * `{ ssr: false }` in Server Components (like layout.tsx).
 *
 * Heavy modals (GlobalSearchModal, MultiStepBookingModal) remain unmounted until
 * explicitly triggered via keyboard shortcut or custom event so their data bundles
 * never ship in the initial critical path. Non-critical background widgets defer
 * until first user interaction or a 3.5s idle fallback to cut hydration TBT.
 */
const WhatsAppWidget = dynamic(() => import('@/components/ui/WhatsAppWidget'), { ssr: false });
const GlobalSearchModal = dynamic(() => import('@/components/search/GlobalSearchModal'), { ssr: false });
const MultiStepBookingModal = dynamic(() => import('@/components/features/MultiStepBookingModal'), { ssr: false });
const SocialProofNotification = dynamic(() => import('@/components/ui/SocialProofNotification'), { ssr: false });
const CookieConsent = dynamic(() => import('@/components/ui/CookieConsent'), { ssr: false });
const TawkToChat = dynamic(() => import('@/components/ui/TawkToChat'), { ssr: false });
const MetaPixel = dynamic(() => import('@/components/monitoring/MetaPixel'), { ssr: false });
const ServiceWorkerRegister = dynamic(() => import('@/components/ui/ServiceWorkerRegister'), { ssr: false });
const GA4Script = dynamic(() => import('@/components/monitoring/GA4Script'), { ssr: false });
const GoogleCustomerReviews = dynamic(() => import('@/components/monitoring/GoogleCustomerReviews'), { ssr: false });
const SentryInit = dynamic(() => import('@/components/monitoring/SentryInit'), { ssr: false });
const WebVitalsReporter = dynamic(() => import('@/components/monitoring/WebVitalsReporter'), { ssr: false });

type BookingModalDetail = { service?: string; test?: string; location?: string };

export default function ClientWidgets() {
  const pathname = usePathname();
  const isStrictAdmin = pathname === "/admin" || Boolean(pathname?.startsWith("/admin/"));
  const [searchMounted, setSearchMounted] = useState(false);
  const [bookingState, setBookingState] = useState<{
    mounted: boolean;
    detail?: BookingModalDetail;
  }>({ mounted: false });
  const [deferredReady, setDeferredReady] = useState(false);

  useEffect(() => {
    if (isStrictAdmin) return;
    const cancelDeferred = scheduleAfterInteractionOrDelay(() => {
      setDeferredReady(true);
    }, 3500);

    const handleOpenSearch = () => {
      setSearchMounted(true);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchMounted(true);
      }
    };

    const handleOpenBooking = (e: Event) => {
      const customEvent = e as CustomEvent<BookingModalDetail>;
      setBookingState((prev) =>
        prev.mounted
          ? prev
          : { mounted: true, detail: customEvent.detail }
      );
    };

    window.addEventListener('open-global-search', handleOpenSearch);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('open-booking-modal', handleOpenBooking);

    return () => {
      cancelDeferred();
      window.removeEventListener('open-global-search', handleOpenSearch);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('open-booking-modal', handleOpenBooking);
    };
  }, [isStrictAdmin]);

  if (isStrictAdmin) return null;

  return (
    <>
      <WhatsAppWidget />
      {searchMounted && <GlobalSearchModal initialOpen />}
      {bookingState.mounted && (
        <MultiStepBookingModal initialOpen initialDetail={bookingState.detail} />
      )}
      {deferredReady && (
        <>
          <SocialProofNotification />
          <CookieConsent />
          <TawkToChat />
          <MetaPixel />
          <GA4Script />
          <SentryInit />
          <WebVitalsReporter />
          <GoogleCustomerReviews />
          <ServiceWorkerRegister />
        </>
      )}
    </>
  );
}
