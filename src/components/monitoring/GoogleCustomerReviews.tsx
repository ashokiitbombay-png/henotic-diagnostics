"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Script from "next/script";
import { scheduleAfterInteractionOrDelay } from "@/lib/analytics/defer-third-party";

/**
 * Google Customer Reviews — Badge + Opt-In Survey
 * Merchant Center ID: 5502255117
 *
 * Two separate Google scripts:
 * 1. merchantwidget.js  → Renders the store rating badge (deferred until interaction/idle)
 * 2. platform.js        → Powers the opt-in survey popup (deferred pre-load or on-demand after booking)
 *
 * Usage:
 *   Badge:  Include <GoogleCustomerReviews /> in layout (auto-renders badge)
 *   Survey: Call triggerGCRSurvey() after booking confirmation
 *
 * @see https://support.google.com/merchants/answer/7124319
 * @see https://support.google.com/merchants/answer/7105655
 */

/* ─── Global type declarations ─── */
declare global {
  interface Window {
    renderOptIn?: () => void;
    merchantwidget?: {
      start: (config: Record<string, unknown>) => void;
    };
    gapi?: {
      load: (module: string, callback: () => void) => void;
      surveyoptin?: {
        render: (config: Record<string, unknown>) => void;
      };
    };
  }
}

const MERCHANT_ID = 5502255117;
const MERCHANT_IFRAME_TITLE = "Google Customer Reviews Merchant Widget";

function applyMerchantIframeTitle() {
  if (typeof document === "undefined") return;
  const primary = document.getElementById("merchantwidgetiframe");
  if (primary && !primary.getAttribute("title")?.trim()) {
    primary.setAttribute("title", MERCHANT_IFRAME_TITLE);
  }
  document
    .querySelectorAll('iframe[id*="merchantwidget"], iframe[src*="merchantwidget"]')
    .forEach((el) => {
      if (!el.getAttribute("title")?.trim()) {
        el.setAttribute("title", MERCHANT_IFRAME_TITLE);
      }
    });
}

/* ─── Opt-In Survey Trigger (exported for BookingForm) ─── */

/**
 * Call this function after a successful booking to trigger
 * the Google Customer Reviews opt-in survey popup.
 *
 * The survey asks the patient if they'd like to receive a
 * follow-up email from Google to rate their experience.
 * This is what powers store ratings in Merchant Center.
 */
export function triggerGCRSurvey(options: {
  orderId: string;
  email: string;
  estimatedDeliveryDate?: string;
}) {
  // Default delivery date = tomorrow (report delivery)
  const deliveryDate =
    options.estimatedDeliveryDate ||
    new Date(Date.now() + 86400000).toISOString().split("T")[0];

  if (typeof window === "undefined") return;

  // If platform.js is already loaded, render immediately
  if (window.gapi?.surveyoptin) {
    window.gapi.surveyoptin.render({
      merchant_id: MERCHANT_ID,
      order_id: options.orderId,
      email: options.email,
      delivery_country: "IN",
      estimated_delivery_date: deliveryDate,
    });
    return;
  }

  // Otherwise, set up renderOptIn so platform.js triggers it on load
  window.renderOptIn = function () {
    window.gapi?.load("surveyoptin", function () {
      window.gapi?.surveyoptin?.render({
        merchant_id: MERCHANT_ID,
        order_id: options.orderId,
        email: options.email,
        delivery_country: "IN",
        estimated_delivery_date: deliveryDate,
      });
    });
  };

  // Load platform.js if not already present
  if (!document.getElementById("gcr-optin-js")) {
    const script = document.createElement("script");
    script.id = "gcr-optin-js";
    script.src =
      "https://apis.google.com/js/platform.js?onload=renderOptIn";
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
  }
}

/* ─── Component: Badge + Script Loader ─── */

/**
 * GoogleCustomerReviews component
 *
 * Defers loading BOTH scripts until user interaction or post-load idle fallback:
 * 1. merchantwidget.js — renders the Google store rating badge
 * 2. platform.js       — pre-loads the opt-in survey library
 *
 * Keeps the iframe accessibility title observer active immediately on mount.
 */
export default function GoogleCustomerReviews() {
  const [loadWidget, setLoadWidget] = useState(false);
  const [loadPlatform, setLoadPlatform] = useState(false);
  const widgetStartedRef = useRef(false);
  const preloadHandlerRef = useRef<(() => void) | null>(null);

  const handleMerchantWidgetLoad = useCallback(() => {
    if (!widgetStartedRef.current && window.merchantwidget) {
      widgetStartedRef.current = true;
      window.merchantwidget.start({
        merchant_id: MERCHANT_ID,
        position: "BOTTOM_LEFT",
        region: "IN",
      });
    }
    applyMerchantIframeTitle();
  }, []);

  useEffect(() => {
    applyMerchantIframeTitle();
    const observer = new MutationObserver(() => {
      applyMerchantIframeTitle();
    });
    if (document.body) {
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["title", "id"],
      });
    }

    const cancelWidget = scheduleAfterInteractionOrDelay(() => {
      if (!document.getElementById("gcr-merchant-widget-js")) {
        setLoadWidget(true);
      }
    }, 3800);

    const cancelPlatform = scheduleAfterInteractionOrDelay(() => {
      if (document.getElementById("gcr-optin-js")) return;
      if (!window.renderOptIn) {
        const preloadHandler = () => {
          window.gapi?.load("surveyoptin", () => {
            // surveyoptin module pre-loaded for instant booking survey rendering
          });
        };
        preloadHandlerRef.current = preloadHandler;
        window.renderOptIn = preloadHandler;
      }
      setLoadPlatform(true);
    }, 4000);

    return () => {
      cancelWidget();
      cancelPlatform();
      observer.disconnect();
      if (
        preloadHandlerRef.current &&
        window.renderOptIn === preloadHandlerRef.current
      ) {
        delete window.renderOptIn;
      }
      preloadHandlerRef.current = null;
    };
  }, []);

  return (
    <>
      {loadWidget && (
        <Script
          id="gcr-merchant-widget-js"
          src="https://www.gstatic.com/shopping/merchant/merchantwidget.js"
          strategy="lazyOnload"
          onLoad={handleMerchantWidgetLoad}
        />
      )}
      {loadPlatform && (
        <Script
          id="gcr-optin-js"
          src="https://apis.google.com/js/platform.js?onload=renderOptIn"
          strategy="lazyOnload"
        />
      )}
    </>
  );
}
