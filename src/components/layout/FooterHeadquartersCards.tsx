"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  BadgeCheck,
  Check,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Navigation,
  PhoneCall,
  Star,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const ACCREDITATION_CHIPS = ["NABL", "ISO 9001", "AERB", "PCPNDT"];

const WHATSAPP_URL = `https://wa.me/918879327184?text=${encodeURIComponent(
  "Hello Henotic Diagnostics, I would like to book a test / scan.",
)}`;
const GOOGLE_PROFILE_URL = "https://share.google/yRA62stKchzN8uOVe";
const GOOGLE_REVIEWS_URL = "https://share.google/IcBtvtVjwozCBFMPp";
const GOOGLE_DIRECTIONS_URL = "https://maps.app.goo.gl/Ex2RG9afjvuEJp7y5";
const GOOGLE_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.4687576643887!2d73.07795039999999!3d19.043116999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c3812919666b%3A0xa377f33beeed1944!2sHenotic%20Diagnostics!5e0!3m2!1sen!2sin!4v1786048629791!5m2!1sen!2sin";
const FACILITY_NAMEPLATE_URL =
  "https://cdn.henoticdiagnostics.com/Front%20Office/henotic-diagnostics-name-plate.webp";

function Glass3DCard({
  children,
  className = "",
  maxTilt = 4,
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    active: false,
  });

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate prefers-reduced-motion media query
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.("change", handler);
    return () => mq.removeEventListener?.("change", handler);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    setTilt({
      rotateX: ((cy - y) / cy) * maxTilt,
      rotateY: ((x - cx) / cx) * maxTilt,
      glareX: (x / rect.width) * 100,
      glareY: (y / rect.height) * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  };

  const style: React.CSSProperties = reducedMotion
    ? {}
    : {
        transform: tilt.active
          ? `perspective(1200px) rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg) translateY(-5px)`
          : "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)",
        transformStyle: "preserve-3d",
        transition: tilt.active
          ? "transform 110ms cubic-bezier(0.22, 1, 0.36, 1)"
          : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
      };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={`sf-hq-glass-3d relative rounded-[28px] overflow-hidden will-change-transform ${className}`}
    >
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[28px] transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.30) 0%, rgba(255,255,255,0) 58%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );
}

export default function FooterHeadquartersCards() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    const fullText = `${siteConfig.name}, ${siteConfig.contact.address}`;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(fullText);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
      {/* LEFT: CORPORATE HEADQUARTERS & FLAGSHIP CENTER — PREMIUM GLASS CARD */}
      <Glass3DCard className="lg:col-span-7" maxTilt={3}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 p-4 sm:p-5 h-full">
          {/* Corporate building photo */}
          <figure className="md:col-span-5 relative m-0 rounded-[22px] overflow-hidden ring-1 ring-white/40 shadow-[0_20px_40px_-14px_rgba(10,5,28,0.6)] aspect-[16/11] md:aspect-auto md:min-h-[460px] h-full">
            <Image
              src={siteConfig.logoUrl}
              alt="Henotic Diagnostics corporate headquarters & flagship center building at Millennium Empire Business Park, Kharghar, Navi Mumbai"
              width={941}
              height={1672}
              loading="lazy"
              sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 400px"
              quality={75}
              className="absolute inset-0 w-full h-full object-cover object-[50%_56%]"
            />
            {/* Soft top & bottom scrims for legible overlays */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-slate-950/45 to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent"
            />

            {/* Floating HQ pill */}
            <span className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-full bg-slate-950/55 backdrop-blur-md border border-white/25 pl-2.5 pr-3.5 py-1.5 text-[10.5px] font-black tracking-[0.14em] uppercase text-white shadow-lg">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              Flagship HQ · Navi Mumbai
            </span>

            {/* Building caption */}
            <figcaption className="absolute inset-x-0 bottom-0 px-4 pb-3.5">
              <p className="text-[13px] font-extrabold text-white leading-tight drop-shadow">
                Millennium Empire Business Park
              </p>
              <p className="text-[11px] font-semibold text-white/80 mt-0.5">
                Sector 15, Kharghar · Navi Mumbai
              </p>
            </figcaption>
          </figure>

          {/* NAP + contact actions */}
          <div className="md:col-span-7 flex flex-col gap-4 md:py-1">
            <div>
              <p className="text-[10.5px] font-black uppercase tracking-[0.16em] text-pink-100/90">
                Corporate Headquarters &amp; Flagship Center
              </p>
              <h3 className="mt-1.5 text-[28px] sm:text-[32px] font-black tracking-tight leading-none text-white drop-shadow-[0_2px_12px_rgba(12,6,34,0.35)]">
                Henotic{" "}
                <span className="bg-gradient-to-r from-amber-200 via-rose-100 to-white bg-clip-text text-transparent">
                  Diagnostics
                </span>
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {ACCREDITATION_CHIPS.map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-1 rounded-full bg-white/[0.12] border border-white/25 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-white whitespace-nowrap"
                  >
                    <BadgeCheck className="w-3 h-3 text-emerald-200" aria-hidden="true" />
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            {/* Address panel with gradient icon tile */}
            <div className="sf-hq-subglass rounded-[20px] p-4 flex gap-3.5">
              <span className="shrink-0 w-11 h-11 rounded-2xl bg-gradient-to-br from-[#fc5c7d] to-[#6a82fb] flex items-center justify-center shadow-[0_10px_22px_-8px_rgba(106,130,251,0.75),inset_0_1px_0_rgba(255,255,255,0.45)]">
                <MapPin className="w-5 h-5 text-white" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <address className="not-italic text-[13.5px] sm:text-[14px] leading-relaxed text-white">
                  Second floor, Millennium Empire Business Park, Plot No. 47, Sector 15, D-Mart Road,
                  Kharghar, Panvel, Navi Mumbai, Maharashtra 410210
                </address>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    aria-label={copied ? "Address copied" : "Copy headquarters address"}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.12] hover:bg-white/[0.22] border border-white/25 px-3 py-1 text-[11px] font-bold text-white transition cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        Copy address
                      </>
                    )}
                  </button>
                  <a
                    href={GOOGLE_DIRECTIONS_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.12] hover:bg-white/[0.22] border border-white/25 px-3 py-1 text-[11px] font-bold text-white transition"
                  >
                    <Navigation className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
                    Directions
                  </a>
                </div>
              </div>
            </div>

            {/* Primary contact buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-[1.4fr_1fr] gap-3">
              <a
                href={siteConfig.contact.phonePrimaryRaw}
                aria-label={`Call Henotic Diagnostics on ${siteConfig.contact.phonePrimary}`}
                className="min-h-[54px] inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-white text-indigo-950 px-4 text-[16px] font-black tracking-wide shadow-[0_14px_30px_-10px_rgba(10,5,28,0.6),inset_0_-2px_0_rgba(30,27,75,0.12)] hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-10px_rgba(10,5,28,0.65)] transition-all"
              >
                <PhoneCall className="w-5 h-5 shrink-0" aria-hidden="true" />
                {siteConfig.contact.phonePrimary}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Chat with Henotic Diagnostics on WhatsApp"
                className="min-h-[54px] inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-white/[0.12] hover:bg-white/20 border border-white/35 backdrop-blur-md text-white px-5 text-[16px] font-black shadow-[0_14px_30px_-12px_rgba(10,5,28,0.55),inset_0_1px_0_rgba(255,255,255,0.35)] hover:-translate-y-0.5 transition-all"
              >
                <MessageCircle className="w-5 h-5 text-emerald-300 shrink-0" aria-hidden="true" />
                WhatsApp
              </a>
            </div>

            {/* Hours & alternate number */}
            <ul className="space-y-2 text-[13px] text-white/90">
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-amber-200 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="font-bold text-white">Open 24 hours · 365 days</strong> — walk-in
                  scans &amp; free home sample collection
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <PhoneCall className="w-4 h-4 text-sky-200 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Alternate line:{" "}
                  <a
                    href={siteConfig.contact.phoneSecondaryRaw}
                    className="font-bold text-white hover:text-amber-200 transition-colors"
                  >
                    {siteConfig.contact.phoneSecondary}
                  </a>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </Glass3DCard>

      {/* RIGHT: GOOGLE RATING + MAP */}
      <div className="lg:col-span-5 flex flex-col gap-5">
        <Glass3DCard className="p-4 sm:p-5" maxTilt={4}>
          <div className="flex items-start gap-4">
            <Image
              width={92}
              height={92}
              src={FACILITY_NAMEPLATE_URL}
              alt="Henotic Diagnostics flagship center nameplate"
              loading="lazy"
              sizes="92px"
              quality={75}
              className="w-[76px] h-[76px] sm:w-[88px] sm:h-[88px] rounded-2xl object-cover ring-2 ring-white/40 shadow-lg shrink-0"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[26px] font-black text-white leading-none">4.9</span>
                <span role="img" className="flex items-center gap-0.5" aria-label="Rated 4.9 out of 5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-300 text-amber-300" aria-hidden="true" />
                  ))}
                </span>
              </div>
              <h4 className="mt-1 font-black text-base sm:text-lg text-white leading-snug">
                Highly Rated on Google
              </h4>
              <p className="text-[12px] text-white/85 leading-relaxed">
                1,070+ verified patient reviews for imaging &amp; NABL pathology.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5 mt-4">
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              className="min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-white text-indigo-950 hover:bg-blue-50 px-3.5 text-xs font-black shadow-md transition"
            >
              View Profile
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noreferrer"
              className="min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/[0.12] hover:bg-white/[0.22] text-white border border-white/30 backdrop-blur-md px-3.5 text-xs font-extrabold transition"
            >
              Read Reviews
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </Glass3DCard>

        <Glass3DCard className="p-2.5 sm:p-3 flex-1" maxTilt={2.5}>
          <div className="flex items-center justify-between gap-2 px-1.5 pb-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-white truncate">
              <MapPin className="w-3.5 h-3.5 text-amber-200 shrink-0" aria-hidden="true" />
              <span className="truncate">Find us · Kharghar, Navi Mumbai</span>
            </span>
            <a
              href={GOOGLE_DIRECTIONS_URL}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 inline-flex items-center gap-1 rounded-full bg-white/[0.12] hover:bg-white/[0.22] border border-white/25 px-2.5 py-1 text-[10.5px] font-extrabold text-white transition"
            >
              Open Maps
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
          <div className="relative flex-1 min-h-[260px] rounded-[20px] overflow-hidden ring-1 ring-white/35">
            <iframe
              title="Henotic Diagnostics Google Map Location"
              src={GOOGLE_EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
            />
            <a
              href={GOOGLE_DIRECTIONS_URL}
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 backdrop-blur-md bg-slate-950/80 hover:bg-slate-950 text-white text-xs font-extrabold px-4 py-2 rounded-full border border-white/25 shadow-xl transition"
            >
              <Navigation className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
              Get Directions
            </a>
          </div>
        </Glass3DCard>
      </div>
    </div>
  );
}
