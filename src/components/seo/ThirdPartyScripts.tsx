"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { scheduleAfterInteractionOrDelay } from "@/lib/analytics/defer-third-party";

const DEFAULT_GTM_ID = "GTM-WKF28JPK";
const CLARITY_PROJECT_ID = "y5fb4rz2a2";
const ADSENSE_CLIENT_ID = "ca-pub-2224247495448831";

function resolveGtmId(): string {
  const candidate = (process.env.NEXT_PUBLIC_GTM_ID || "").trim();
  if (/^GTM-[A-Z0-9]{5,}$/i.test(candidate) && !/^GTM-X+$/i.test(candidate)) {
    return candidate;
  }
  return DEFAULT_GTM_ID;
}

export default function ThirdPartyScripts() {
  const pathname = usePathname();
  const isStrictAdmin = pathname === "/admin" || Boolean(pathname?.startsWith("/admin/"));
  const [loadCoreScripts, setLoadCoreScripts] = useState(false);
  const [loadAds, setLoadAds] = useState(false);
  const gtmId = resolveGtmId();

  useEffect(() => {
    if (isStrictAdmin) return;
    (window as unknown as { dataLayer?: unknown[] }).dataLayer =
      (window as unknown as { dataLayer?: unknown[] }).dataLayer || [];

    return scheduleAfterInteractionOrDelay(() => {
      setLoadCoreScripts(true);
    }, 3600);
  }, [isStrictAdmin]);

  useEffect(() => {
    if (isStrictAdmin || !loadCoreScripts) return;
    const timer = setTimeout(() => {
      setLoadAds(true);
    }, 400);
    return () => clearTimeout(timer);
  }, [isStrictAdmin, loadCoreScripts]);

  if (isStrictAdmin) return null;

  return (
    <>
      {loadCoreScripts && (
        <>
          <Script
            id="gtm-loader"
            strategy="lazyOnload"
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`,
            }}
          />
          <Script
            id="microsoft-clarity"
            strategy="lazyOnload"
            dangerouslySetInnerHTML={{
              __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");`,
            }}
          />
        </>
      )}
      {loadAds && (
        <Script
          id="google-adsense"
          strategy="lazyOnload"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
          crossOrigin="anonymous"
        />
      )}
    </>
  );
}
