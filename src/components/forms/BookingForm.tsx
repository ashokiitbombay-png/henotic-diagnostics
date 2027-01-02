"use client";

import React, { useState, useEffect, useMemo, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { User, Phone, Activity, MapPin, Calendar, Clock, ShieldCheck, Award, FileCheck, CheckCircle2, Lock, HeartPulse, ChevronDown, Sparkles } from "lucide-react";

import { services } from "@/config/services";
import { REGION_LOCATIONS, REGION_NAMES } from "@/config/locations";
import { validateBooking } from "@/lib/validations/bookingSchema";
import { submitBookingAction } from "@/actions/booking";
import { trackLeadSubmission } from "@/lib/analytics/tracking";
import Input from "@/components/ui/Input";
import { getSlotsForDate } from "@/actions/slots";
import CertificateViewer from "@/components/ui/CertificateViewer";
import { CERTIFICATE_MAP } from "@/config/certificates";
import { triggerGCRSurvey } from "@/components/monitoring/GoogleCustomerReviews";
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppSendUrl,
} from "@/lib/whatsapp/booking-message";

const formatSlug = (slug: string) => {
  const acronyms = ["mri", "ct", "pet", "nt", "usg", "ecg", "cbc", "lft", "kft", "hba1c", "dexa", "bmd", "tmt", "bpp", "fnac", "dtpa", "mag3", "gfr", "vdrl", "hiv", "hpv", "std", "sti", "tavr", "cbd", "hrct", "mrcp", "pns", "nipt", "nips", "nippt", "dna", "ngs", "rna", "fapi", "dota", "dopa", "psma", "als", "bls", "icu"];
  return slug.split('-').map(word => {
    const lower = word.toLowerCase();
    if (acronyms.includes(lower)) {
      if (lower === 'hba1c') return 'HbA1c';
      return word.toUpperCase();
    }
    return word.charAt(0).toUpperCase() + word.slice(1);
  }).join(' ');
};

// --- STRUCTURED LOCATION DATA GENERATED DYNAMICALLY ---
const LOCATIONS = Object.entries(REGION_LOCATIONS).map(([regionSlug, cities]) => ({
  region: REGION_NAMES[regionSlug] || formatSlug(regionSlug),
  cities: cities.map((c) => {
    if (c === "cbd-belapur") return "CBD Belapur";
    if (c.endsWith("-east")) return formatSlug(c.replace("-east", "")) + " East";
    return formatSlug(c);
  })
}));

// --- SLUGS CATEGORY MAP FOR DYNAMIC GROUPING ---
const CATEGORY_SLUGS: Record<string, string[]> = {
  "Diagnostic Services": [
    "diagnostic-center", "medical-imaging-center", "radiology-center", "pathology-lab", "diagnostic-lab", 
    "diagnostic-services", "medical-diagnostics", "diagnostic-imaging", "medical-imaging", "radiology-services"
  ],
  "Health Checkups & Screening": [
    "health-checkup", "full-body-check-up", "master-health-checkup", "executive-health-checkup", "executive-health-screening", 
    "preventive-health-checkup", "preventive-health-screening", "annual-health-checkup", "corporate-health-checkup", 
    "employee-health-checkup", "pre-employment-health-checkup", "wellness-screening", "health-screening", 
    "women-health-checkup", "women-health-screening", "men-health-checkup", "men-health-screening", 
    "senior-citizen-health-checkup", "senior-health-checkup", "family-health-checkup", "heart-health-checkup", 
    "cardiac-health-checkup", "diabetes-health-checkup", "diabetes-health-screening", "cancer-screening", 
    "cancer-screening-package"
  ],
  "Pathology & Lab Tests": [
    "blood-test", "lab-test", "pathology-test", "home-blood-collection", "cbc-test", "lipid-profile", 
    "thyroid-test", "thyroid-profile", "liver-function-test", "kidney-function-test", "diabetes-test", 
    "hba1c-test", "vitamin-d-test", "vitamin-b12-test", "iron-profile", "urine-test", "stool-test", 
    "hormone-test", "allergy-test", "allergy-testing", "allergy-blood-test", "allergy-test-cost",
    "allergy-test-price", "allergy-test-near-me", "allergy-testing-lab", "allergy-profile-test",
    "allergy-panel-test", "comprehensive-allergy-test", "allergy-screening-test", "allergy-diagnosis-test",
    "tumor-marker-test", "infection-test", "covid-test", "dengue-test", "malaria-test", "typhoid-test"
  ],
  "Ultrasound & Sonography": [
    "ultrasound", "sonography", "usg-scan", "abdominal-ultrasound", "pelvic-ultrasound", "abdomen-pelvis-ultrasound", 
    "whole-abdomen-ultrasound", "whole-abdomen-sonography", "upper-abdomen-sonography", "lower-abdomen-sonography", 
    "kidney-ultrasound", "kub-ultrasound", "prostate-ultrasound", "scrotal-ultrasound", "testicular-ultrasound", 
    "groin-ultrasound", "inguinal-ultrasound", "thyroid-ultrasound", "breast-ultrasound", "neck-ultrasound", 
    "neck-sonography", "parotid-ultrasound", "salivary-gland-ultrasound", "axilla-ultrasound", "soft-tissue-ultrasound", 
    "musculoskeletal-ultrasound", "vascular-ultrasound", "small-parts-ultrasound", "transvaginal-ultrasound", 
    "transrectal-ultrasound", "guided-ultrasound", "guided-fnac", "guided-biopsy", "ultrasound-guided-procedure"
  ],
  "Pregnancy & Fetal Medicine": [
    "pregnancy-sonography", "obstetric-ultrasound", "early-pregnancy-scan", "pregnancy-dating-scan", 
    "dating-scan", "viability-scan", "first-trimester-scan", "second-trimester-scan", "third-trimester-scan", 
    "nt-scan", "anomaly-scan", "target-scan", "targeted-anomaly-scan", "level-2-scan", "growth-scan", 
    "fetal-growth-scan", "fetal-wellbeing-scan", "fetal-weight-estimation", "cervical-length-scan", 
    "fetal-doppler", "fetal-doppler-study", "fetal-echocardiography", "fetal-bpp", 
    "biophysical-profile", "bpp-scan", "high-risk-pregnancy-scan", "multiple-pregnancy-scan", 
    "twin-pregnancy-scan", "antenatal-scan", "fetal-medicine-scan"
  ],
  "Doppler Studies": [
    "color-doppler", "doppler-scan", "pregnancy-doppler", "obstetric-doppler", "arterial-doppler", 
    "venous-doppler", "vascular-doppler", "vascular-color-doppler", "carotid-doppler", "carotid-artery-doppler", 
    "renal-doppler", "uterine-artery-doppler", "uterine-doppler", "umbilical-artery-doppler", 
    "middle-cerebral-artery-doppler", "lower-limb-doppler", "upper-limb-doppler", "peripheral-arterial-doppler", 
    "venous-insufficiency-scan", "deep-vein-thrombosis-scan", "dvt-doppler"
  ],
  "Breast Imaging": [
    "mammography", "digital-mammography", "3d-mammography", "sonomammography", "breast-imaging", 
    "breast-screening", "breast-cancer-screening", "breast-diagnostics", "digital-breast-tomosynthesis", 
    "3d-breast-imaging"
  ],
  "Women's Health & Fertility": [
    "follicular-study", "fertility-scan", "fertility-assessment", "fertility-monitoring", 
    "ovulation-study", "ovulation-monitoring", "reproductive-health-screening", "gynecology-ultrasound", 
    "pelvic-scan-for-fertility", "hsg-test", "ssg-test"
  ],
  "MRI Services": [
    "mri-scan", "mri-brain", "brain-mri", "mri-spine", "spine-mri", "cervical-spine-mri", 
    "lumbar-spine-mri", "whole-spine-mri", "mri-neck", "mri-shoulder", "shoulder-mri", "mri-elbow", 
    "mri-wrist", "mri-hand", "mri-hip", "mri-thigh", "mri-knee", "knee-mri", "mri-ankle", "mri-foot", 
    "mri-joint", "pelvis-mri", "abdominal-mri", "mri-whole-abdomen", "breast-mri", "cardiac-mri", 
    "mri-pituitary", "mri-orbit", "mri-face", "mri-paranasal-sinus", "mri-prostate", "mri-enterography", 
    "mri-mrcp", "mrcp-scan", "mr-angiography", "mri-angiography", "whole-body-mri", "contrast-mri", 
    "mri-brain-screening"
  ],
  "CT Scan Services": [
    "ct-scan", "hrct-scan", "hrct-chest", "ct-brain", "brain-ct-scan", "ct-neck", "ct-face", 
    "ct-orbit", "ct-pns", "ct-temporal-bone", "ct-spine", "chest-ct-scan", "abdomen-ct-scan", 
    "ct-abdomen-pelvis", "ct-kub", "cardiac-ct-scan", "ct-angiography", "coronary-ct-angiography", 
    "ct-coronary-angiography", "ct-pulmonary-angiography", "ct-enterography", "ct-colonography", 
    "ct-urology", "ct-guided-biopsy", "ct-guided-fnac", "whole-body-ct-scan", "contrast-ct-scan", 
    "low-dose-ct", "lung-cancer-screening-ct"
  ],
  "PET CT & Nuclear Medicine": [
    "pet-ct", "whole-body-pet-ct", "fdg-pet-ct", "oncology-pet-ct", 
    "cardiac-pet-ct", "neurology-pet-ct", "cancer-pet-scan", "pet-cancer-screening", "spect-scan", 
    "nuclear-medicine", "dtpa-scan", "ec-scan", "renal-scan", "renal-function-scan", "ec-renal-scan", 
    "mag3-scan", "bone-scan", "bone-scintigraphy", "thyroid-scan", "thyroid-scintigraphy", 
    "thyroid-uptake-scan", "parathyroid-scan", "gfr-test", "myocardial-perfusion-scan", 
    "lung-perfusion-scan", "gastric-emptying-study", "hepatobiliary-scan",
    "fapi-pet-ct", "fapi-pet-scan", "dota-pet-ct", "dota-pet-scan", "dopa-scan", "dopa-pet-ct", "psma-pet-scan"
  ],
  "Bone Health & DEXA": [
    "dexa-bone-scan", "bone-density-test", "bmd-test", "osteoporosis-screening"
  ],
  "Cardiology Diagnostics": [
    "ecg", "2d-echo", 
    "color-echo", "stress-echo", "dobutamine-stress-echo", "tmt-test", "stress-test", "holter-monitoring", 
    "24-hour-holter", "48-hour-holter", "72-hour-holter", "ambulatory-ecg", "ambulatory-bp-monitoring", 
    "bp-monitoring", "24-hour-bp-monitoring", "heart-screening", "cardiac-screening", 
    "cardiac-risk-assessment", "cardiac-evaluation"
  ],
  "Cardiac Interventions": [
    "angiography", "coronary-angiography", "angioplasty", "tavr", "cardiac-catheterization"
  ],
  "Fibroscan & Liver Diagnostics": [
    "fibroscan", "fibroscan-test", "liver-fibroscan", "liver-elastography", "hepatic-elastography", 
    "fatty-liver-assessment", "fatty-liver-screening", "fatty-liver-scan", "liver-health-assessment", 
    "liver-screening", "liver-fibrosis-assessment", "liver-stiffness-test", "cirrhosis-screening", 
    "chronic-liver-disease-screening"
  ],
  "Genetic Testing & Molecular Diagnostics": [
    "prenatal-test", "prenatal-genetic-testing", "nipt-test", "karyotype-test", 
    "chromosomal-analysis", "chromosomal-testing", "chromosome-analysis", "genetic-test", 
    "genetic-screening", "genetic-counselling", "genetic-counselling-service", "carrier-screening", 
    "carrier-testing", "dna-test", "dna-analysis", "paternity-test", "relationship-dna-test", 
    "molecular-diagnostics", "cytogenetics", "fertility-genetic-test", "fertility-genetic-screening", 
    "reproductive-genetics", "fetal-genetic-testing",
    "prenatal-whole-exome-sequencing", "whole-exome-sequencing-mitochondrial-dna"
  ],
  "Genomic Sequencing": [
    "whole-exome-sequencing", "whole-genome-sequencing", "clinical-exome-sequencing", "targeted-gene-panel",
    "next-generation-sequencing", "trio-whole-exome-sequencing", "rna-sequencing", "transcriptome-sequencing",
    "exome-plus-sequencing", "mitochondrial-genome-sequencing", "long-read-genome-sequencing",
    "copy-number-variation-analysis", "chromosomal-microarray", "whole-transcriptome-sequencing",
    "metagenomic-sequencing", "16s-rrna-sequencing", "cell-free-dna-sequencing", "liquid-biopsy-ngs",
    "liquid-biopsy-test", "liquid-biopsy-test-cost", "liquid-biopsy-test-price", "liquid-biopsy-blood-test",
    "liquid-biopsy-for-cancer", "liquid-biopsy-testing-laboratory", "liquid-biopsy-test-near-me",
    "liquid-biopsy-diagnostic-services", "advanced-liquid-biopsy-test", "liquid-biopsy-test-booking",
    "liquid-biopsy-cancer-test-price", "liquid-biopsy-sample-collection", "liquid-biopsy-test-centre",
    "liquid-biopsy-molecular-testing", "liquid-biopsy-lab-near-me",
    "somatic-tumor-sequencing", "germline-sequencing"
  ],
  "Microbiome Testing": [
    "gut-microbiome-test", "gut-health-test", "stool-microbiome-analysis", "16s-rrna-sequencing",
    "metagenomic-sequencing", "gut-dysbiosis-test", "gut-flora-analysis", "microbiome-dna-sequencing"
  ],
  "Urology Diagnostics": [
    "uroflowmetry", "urodynamic-study", "complete-urodynamic-study", "video-urodynamic-study",
    "cystometry", "pressure-flow-study", "post-void-residual-urine", "urethral-pressure-profile",
    "leak-point-pressure-test", "pelvic-floor-electromyography"
  ]
};

// --- STRUCTURED SERVICES DATA GENERATED DYNAMICALLY ---
const SERVICES = Object.entries(CATEGORY_SLUGS).map(([category, slugs]) => ({
  category,
  items: slugs.filter(s => services.includes(s)).map(formatSlug)
}));

const ACCREDITATIONS = [
  { title: "NABL", img: "https://cdn.henoticdiagnostics.com/Miscellaneous%20Section%20Images/b027e422-nabl-certified-henotic-diagnostics.webp"},
  { title: "ISO", img: "https://cdn.henoticdiagnostics.com/Miscellaneous%20Section%20Images/b04115be-iso-certified-henotic-diagnostics.webp" },
  { title: "AERB", img: "https://cdn.henoticdiagnostics.com/2026/01/b3a1aaeb-aerb-certified-henotic-diagnostics.webp" },
  { title: "PCPNDT", img: "https://cdn.henoticdiagnostics.com/2026/01/3a45d45f-pcpndt-certified-henotic-diagnostics.webp" },
  { title: "NABH", img: "https://cdn.henoticdiagnostics.com/Miscellaneous%20Section%20Images/fb54c3da-nabh-certified-henotic-diagnostics.webp" }
];

export interface BookingFormProps {
  defaultService?: string;
  defaultServiceSlug?: string;
}

export default function BookingForm({ defaultService = "", defaultServiceSlug = "" }: BookingFormProps = {}) {
  const [formData, setFormData] = useState({ name: "", mobile: "", test: defaultService, center: "", date: "", time: "", slotId: "" });
  const [isPending, startTransition] = useTransition();
  const [availableSlots, setAvailableSlots] = useState<{ id: string; time: string; available: boolean }[]>([]);
  const [activeCert, setActiveCert] = useState<{ url: string; title: string } | null>(null);
  const [submittedConfirmation, setSubmittedConfirmation] = useState<{ appointmentId: string; waUrl: string } | null>(null);
  const [utmData, setUtmData] = useState({
    utmSource: "",
    utmMedium: "",
    utmCampaign: "",
    utmTerm: "",
    utmContent: "",
    gclid: "",
    fbclid: "",
    pageUrl: "",
    sourcePagePath: "",
    referrer: "",
  });

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const source = params.get("utm_source") || sessionStorage.getItem("utm_source") || "";
      const medium = params.get("utm_medium") || sessionStorage.getItem("utm_medium") || "";
      const campaign = params.get("utm_campaign") || sessionStorage.getItem("utm_campaign") || "";
      const term = params.get("utm_term") || sessionStorage.getItem("utm_term") || "";
      const content = params.get("utm_content") || sessionStorage.getItem("utm_content") || "";

      if (params.get("utm_source")) sessionStorage.setItem("utm_source", params.get("utm_source")!);
      if (params.get("utm_medium")) sessionStorage.setItem("utm_medium", params.get("utm_medium")!);
      if (params.get("utm_campaign")) sessionStorage.setItem("utm_campaign", params.get("utm_campaign")!);
      if (params.get("utm_term")) sessionStorage.setItem("utm_term", params.get("utm_term")!);
      if (params.get("utm_content")) sessionStorage.setItem("utm_content", params.get("utm_content")!);

      const gclid = params.get("gclid") || sessionStorage.getItem("gclid") || "";
      const fbclid = params.get("fbclid") || sessionStorage.getItem("fbclid") || "";
      if (params.get("gclid")) sessionStorage.setItem("gclid", params.get("gclid")!);
      if (params.get("fbclid")) sessionStorage.setItem("fbclid", params.get("fbclid")!);

      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate UTM params from sessionStorage post-mount
      setUtmData({
        utmSource: source,
        utmMedium: medium,
        utmCampaign: campaign,
        utmTerm: term,
        utmContent: content,
        gclid,
        fbclid,
        pageUrl: window.location.href,
        sourcePagePath: window.location.pathname,
        referrer: document.referrer || "",
      });
    } catch (e) {
      console.warn("Failed to parse or save UTM params:", e);
    }
  }, []);

  const progress = useMemo(() => {
    let filled = 0;
    if (formData.name.trim() !== "") filled += 20;
    if (formData.mobile.trim() !== "" && formData.mobile.length >= 10) filled += 20;
    if (formData.test !== "") filled += 20;
    if (formData.center !== "") filled += 20;
    if (formData.date !== "" && (formData.slotId !== "" || formData.time !== "")) filled += 20;
    return filled;
  }, [formData]);

  const fetchSlots = (date: string, center: string, test: string) => {
    if (!date || !center || !test) return;
    startTransition(async () => {
      try {
        const response = await getSlotsForDate(date, center, test);
        if (response.success && response.slots) {
          setAvailableSlots(response.slots);
          setFormData(prev => ({
            ...prev,
            slotId: response.slots!.some(s => s.id === prev.slotId) ? prev.slotId : ""
          }));
        } else {
          setAvailableSlots([]);
        }
      } catch (err) {
        console.error("Failed fetching CRM slots:", err);
        setAvailableSlots([]);
      }
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (name === "date" || name === "center" || name === "test") {
      const updatedDate = name === "date" ? value : formData.date;
      const updatedCenter = name === "center" ? value : formData.center;
      const updatedTest = name === "test" ? value : formData.test;
      fetchSlots(updatedDate, updatedCenter, updatedTest);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const selectedSlotTime = formData.slotId === "custom" 
      ? formData.time 
      : (availableSlots.find(s => s.id === formData.slotId)?.time || formData.time || "");

    // 1. Run Shared Validation
    const validation = validateBooking({
      name: formData.name,
      phone: formData.mobile,
      service: formData.test,
      location: formData.center,
      date: formData.date,
      time: selectedSlotTime
    });

    if (!validation.success) {
      alert(Object.values(validation.errors || {}).join("\n"));
      return;
    }

    // 🚀 GOOGLE ADS CONVERSION TRACKING
    trackLeadSubmission(formData.test, formData.center);

    const buildWaUrl = (appointmentId?: string) =>
      buildWhatsAppSendUrl(
        buildWhatsAppBookingMessage({
          title: "NEW DIAGNOSTIC APPOINTMENT BOOKING REQUEST",
          serviceDetails: [
            { icon: "🔎", label: "Enquiry Page", value: defaultService || formData.test },
            { icon: "🔬", label: "Selected Test / Scan", value: formData.test },
            { icon: "🏥", label: "Preferred Center", value: formData.center },
            { icon: "🆔", label: "Booking Reference", value: appointmentId },
          ],
          patientDetails: [
            { icon: "👤", label: "Patient Name", value: formData.name.trim() },
            { icon: "📞", label: "Phone Number", value: formData.mobile.trim() },
            { icon: "📅", label: "Preferred Date", value: formData.date || "Earliest available" },
            { icon: "⏰", label: "Preferred Time", value: selectedSlotTime || "Earliest available" },
          ],
          portalName: "Portal",
        }),
      );
    const waUrl = buildWaUrl();

    // 2. Trigger Server Action asynchronously (runs in background to write to CRM + dispatch Email/WhatsApp alerts)
    submitBookingAction({
      name: formData.name,
      phone: formData.mobile,
      service: formData.test,
      serviceSlug: defaultServiceSlug || undefined,
      location: formData.center,
      date: formData.date,
      time: selectedSlotTime,
      slotId: formData.slotId === "custom" ? "custom_slot" : formData.slotId,
      channel: "booking_form",
      source: typeof window !== "undefined" ? window.location.pathname : undefined,
      consentAcceptedAt: new Date().toISOString(),
      ...utmData
    })
    .then((res) => {
      if (res.success) {
        const apptId = res.appointmentId || `HN-${Date.now().toString(36).toUpperCase().slice(-6)}`;
        setSubmittedConfirmation({
          appointmentId: apptId,
          waUrl: buildWaUrl(apptId),
        });
      }
      if (res.success && res.crmBooked) {
        console.log(`✅ [CRM BOOKING SUCCESS] Appointment created in CRM. ID: ${res.appointmentId}`);

        // 🌟 Trigger Google Customer Reviews opt-in survey
        // This enables store rating collection in Merchant Center (ID: 5502255117)
        triggerGCRSurvey({
          orderId: res.appointmentId || `HENO-${Date.now()}`,
          email: `${formData.mobile}@henotic.in`, // Fallback email from phone
          estimatedDeliveryDate: formData.date || new Date(Date.now() + 86400000).toISOString().split('T')[0],
        });
      } else {
        console.warn(`⚠️ [CRM BOOKING FALLBACK] CRM fallback response:`, res.message);
      }
    })
    .catch(err => {
      console.error("❌ Error triggering server action:", err);
    });

    // 3. ALWAYS open client-side WhatsApp message link for manual agent monitoring
    window.open(waUrl, '_blank');
  };

  /* ─── SELECT FIELD SHARED CLASSES ─── */
  const selectClasses =
    "w-full min-w-0 min-h-[52px] pl-14 sm:pl-[60px] pr-11 py-3.5 rounded-2xl bg-slate-50/80 hover:bg-white focus:bg-white border-[1.5px] border-slate-200/90 hover:border-[#b866d6]/50 focus:border-[#7379f0] focus:ring-4 focus:ring-[#ee72ae]/15 shadow-[inset_0_2px_4px_rgba(15,23,42,0.03),0_2px_10px_rgba(115,121,240,0.08)] focus:shadow-[0_10px_24px_-6px_rgba(115,121,240,0.28)] text-slate-900 font-semibold outline-none transition-all duration-200 appearance-none cursor-pointer text-base leading-snug";

  return (
    <>
    {/* ═══════════════════════════════════════════════════════════════ */}
    {/* 3D FLOATING GRADIENT PORTAL CARD (MATCHED TO HEADER & FOOTER)    */}
    {/* ═══════════════════════════════════════════════════════════════ */}
    <section className="w-full max-w-4xl mx-auto px-1 sm:px-3 py-3 sm:py-6 relative">
      <div className="relative group/card">
        {/* Layer 1: Volumetric Header-Footer Ambient Glow behind form */}
        <div
          aria-hidden="true"
          className="absolute -inset-2.5 sm:-inset-5 rounded-[2.25rem] sm:rounded-[3rem] bg-[linear-gradient(135deg,rgba(238,114,174,0.52)_0%,rgba(168,85,247,0.38)_50%,rgba(115,121,240,0.52)_100%)] blur-2xl sm:blur-3xl opacity-80 pointer-events-none"
        />

        {/* Layer 2: Offset 3D Stacked Extrusion Plate */}
        <div
          aria-hidden="true"
          className="absolute -bottom-3 sm:-bottom-4 inset-x-3 sm:inset-x-7 h-full rounded-[1.85rem] sm:rounded-[2.45rem] bg-header-footer-gradient opacity-35 pointer-events-none"
        />

        {/* Layer 3: Luminous Gradient Rim Bezel + Deep Multi-Stop 3D Drop Shadow */}
        <div className="relative p-[3px] sm:p-[4px] rounded-[1.75rem] sm:rounded-[2.35rem] bg-[linear-gradient(135deg,#ee72ae_0%,#b866d6_50%,#7379f0_100%)] shadow-[0_34px_75px_-16px_rgba(67,56,202,0.38),0_20px_42px_-12px_rgba(217,70,143,0.30),0_8px_18px_-6px_rgba(15,23,42,0.18)]">

          {/* ── INNER PORCELAIN GLASS CARD ── */}
          <div className="bg-white/[0.97] backdrop-blur-2xl rounded-[1.6rem] sm:rounded-[2.15rem] overflow-hidden ring-1 ring-white/80">

            {/* ── JEWEL GRADIENT HEADER (HIGH-CONTRAST HEADER/FOOTER HARMONY) ── */}
            <div className="relative px-4 sm:px-8 md:px-10 py-7 sm:py-10 text-center overflow-hidden bg-[linear-gradient(135deg,#be2a77_0%,#8646c8_48%,#4f56d9_100%)]">
              <div
                aria-hidden="true"
                className="absolute -top-24 -left-16 w-64 h-64 rounded-full bg-[#ee72ae]/35 blur-3xl pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-24 -right-16 w-72 h-72 rounded-full bg-[#7379f0]/40 blur-3xl pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.12] pointer-events-none"
                style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "22px 22px" }}
              />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-white text-[10px] sm:text-xs font-black uppercase tracking-[0.16em] mb-3.5 sm:mb-4 border border-white/25 shadow-sm">
                  <Sparkles size={13} className="text-amber-300" /> Official Booking Portal
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-2.5 sm:mb-3 tracking-tight leading-tight drop-shadow-sm">
                  Excellence in{" "}
                  <span className="text-amber-200">Diagnostics</span>
                </h2>
                <p className="text-white/90 font-semibold text-xs sm:text-base max-w-xl mx-auto leading-relaxed">
                  12+ Years of clinical precision. NABL &amp; ISO Accredited. Trusted across Mumbai &amp; Navi Mumbai.
                </p>

                {/* Trust Badges Row */}
                <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2.5 mt-4 sm:mt-6">
                  {[
                    { icon: Award, label: "NABL Accredited" },
                    { icon: FileCheck, label: "PCPNDT Registered" },
                    { icon: Activity, label: "Advanced MRI & CT" },
                    { icon: Clock, label: "Same Day Reports" },
                    { icon: MapPin, label: "Home Collection" },
                  ].map(({ icon: BadgeIcon, label }) => (
                    <span
                      key={label}
                      className="bg-white/15 backdrop-blur-md px-2.5 sm:px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 text-[10px] sm:text-xs font-bold text-white border border-white/20 whitespace-nowrap shadow-xs"
                    >
                      <BadgeIcon size={12} className="text-amber-300 shrink-0" />
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* ── FORM BODY ── */}
            <div className="px-4 sm:px-8 md:px-10 py-6 sm:py-8 md:py-9">

              {/* ── PROGRESS BAR CARD ── */}
              <div className="mb-5 sm:mb-6 bg-gradient-to-br from-[#fdf5fa] via-white to-[#f4f6ff] p-4 sm:p-5 rounded-2xl border border-[#b866d6]/20 shadow-[0_8px_22px_-10px_rgba(115,121,240,0.22)]">
                <div className="flex justify-between items-center gap-3 mb-2.5">
                  <div>
                    <h3 className="text-base sm:text-xl font-black text-slate-900 tracking-tight">
                      Secure Appointment
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-slate-500">
                      Complete details for instant confirmation.
                    </p>
                  </div>
                  <div className="shrink-0 px-3 py-1 rounded-xl bg-white border border-[#ee72ae]/25 shadow-sm">
                    <span className="text-xl sm:text-2xl font-black bg-header-footer-gradient bg-clip-text text-transparent">
                      {progress}%
                    </span>
                  </div>
                </div>
                <div className="w-full bg-slate-200/75 h-2.5 sm:h-3 rounded-full overflow-hidden p-0.5 shadow-inner">
                  <div
                    className="h-full rounded-full transition-all duration-700 ease-out bg-header-footer-gradient shadow-[0_0_12px_rgba(238,114,174,0.55)]"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* ── BOOKING FORM ── */}
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5 w-full">

                {/* Trust Signals Strip */}
                <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-6 bg-gradient-to-r from-[#ee72ae]/10 via-[#b866d6]/10 to-[#7379f0]/10 py-2.5 px-3 sm:px-4 rounded-2xl border border-[#b866d6]/20">
                  <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-black text-slate-700 uppercase tracking-wide">
                    <Lock size={13} className="text-[#5558e8]" /> 256-Bit Secure
                  </div>
                  <div className="hidden sm:block w-1 h-1 rounded-full bg-[#b866d6]/50" />
                  <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-black text-slate-700 uppercase tracking-wide">
                    <HeartPulse size={13} className="text-[#d9468f]" /> Priority Care
                  </div>
                  <div className="hidden sm:block w-1 h-1 rounded-full bg-[#b866d6]/50" />
                  <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-black text-slate-700 uppercase tracking-wide">
                    <ShieldCheck size={13} className="text-[#7c3aed]" /> No Hidden Fees
                  </div>
                </div>

                {/* Name + Mobile Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                  <Input
                    label="Patient Name *"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Full patient name"
                    icon={User}
                  />
                  <Input
                    label="Mobile Number *"
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                    placeholder="10-digit WhatsApp number"
                    icon={Phone}
                  />
                </div>

                {/* Test + Center Row on Desktop, Stacked on Mobile */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                  {/* Test Select */}
                  <div className="relative group w-full min-w-0 flex flex-col gap-1.5">
                    <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 pl-1 select-none">
                      Diagnostic Test / Scan *
                    </label>
                    <div className="relative w-full min-w-0">
                      <div className="absolute inset-y-0 left-0 pl-3.5 sm:pl-4 flex items-center pointer-events-none z-10">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#ee72ae]/12 to-[#7379f0]/15 flex items-center justify-center text-[#7c3aed] group-focus-within:from-[#ee72ae]/25 group-focus-within:to-[#7379f0]/25 group-focus-within:text-[#be2a77] transition-all duration-200">
                          <Activity size={17} />
                        </div>
                      </div>
                      <select aria-label="Select Test Category" name="test" value={formData.test} onChange={handleChange} required className={selectClasses}>
                        <option value="" disabled className="text-slate-400">Select Test Name</option>
                        {SERVICES.map((category, idx) => (
                          <optgroup key={idx} label={category.category} className="font-bold text-slate-900 bg-slate-50">
                            {category.items.map((test, i) => (
                              <option key={i} value={test} className="font-medium text-slate-700 bg-white">{test}</option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                      <div className="absolute inset-y-0 right-0 pr-3.5 sm:pr-4 flex items-center pointer-events-none">
                        <ChevronDown size={18} className="text-[#7379f0]" />
                      </div>
                    </div>
                  </div>

                  {/* Center Select */}
                  <div className="relative group w-full min-w-0 flex flex-col gap-1.5">
                    <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 pl-1 select-none">
                      Nearest Diagnostic Center *
                    </label>
                    <div className="relative w-full min-w-0">
                      <div className="absolute inset-y-0 left-0 pl-3.5 sm:pl-4 flex items-center pointer-events-none z-10">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#ee72ae]/12 to-[#7379f0]/15 flex items-center justify-center text-[#7c3aed] group-focus-within:from-[#ee72ae]/25 group-focus-within:to-[#7379f0]/25 group-focus-within:text-[#be2a77] transition-all duration-200">
                          <MapPin size={17} />
                        </div>
                      </div>
                      <select aria-label="Select Nearest Center" name="center" value={formData.center} onChange={handleChange} required className={selectClasses}>
                        <option value="" disabled className="text-slate-400">Select Nearest Center</option>
                        {LOCATIONS.map((region, idx) => (
                          <optgroup key={idx} label={region.region} className="font-bold text-slate-900 bg-slate-50">
                            {region.cities.map((city, i) => (
                              <option key={i} value={`${city}, ${region.region}`} className="font-medium text-slate-700 bg-white">{city}</option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                      <div className="absolute inset-y-0 right-0 pr-3.5 sm:pr-4 flex items-center pointer-events-none">
                        <ChevronDown size={18} className="text-[#7379f0]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Date + Time Row: Clean single-column on mobile, 2-column on sm+ */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                  <Input
                    label="Preferred Date *"
                    aria-label="Select Date"
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    icon={Calendar}
                    className="cursor-pointer"
                  />

                  {isPending ? (
                    <div className="flex flex-col gap-1.5 w-full min-w-0">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 pl-1 select-none">
                        Preferred Time Slot *
                      </span>
                      <div className="w-full min-h-[52px] px-4 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm text-slate-400 font-semibold text-base select-none animate-pulse flex items-center">
                        Loading available slots...
                      </div>
                    </div>
                  ) : availableSlots.length > 0 ? (
                    <div className="flex flex-col gap-3 w-full min-w-0">
                      <div className="relative group w-full min-w-0 flex flex-col gap-1.5">
                        <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 pl-1 select-none">
                          Preferred Time Slot *
                        </label>
                        <div className="relative w-full min-w-0">
                          <div className="absolute inset-y-0 left-0 pl-3.5 sm:pl-4 flex items-center pointer-events-none z-10">
                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#ee72ae]/12 to-[#7379f0]/15 flex items-center justify-center text-[#7c3aed] group-focus-within:from-[#ee72ae]/25 group-focus-within:to-[#7379f0]/25 group-focus-within:text-[#be2a77] transition-all duration-200">
                              <Clock size={17} />
                            </div>
                          </div>
                          <select
                            aria-label="Select Appointment Slot"
                            name="slotId"
                            value={formData.slotId}
                            onChange={handleChange}
                            required
                            className={selectClasses}
                          >
                            <option value="" disabled>Select Time Slot</option>
                            {availableSlots.map(slot => (
                              <option key={slot.id} value={slot.id}>
                                {slot.time}
                              </option>
                            ))}
                            <option value="custom">Choose Custom Time...</option>
                          </select>
                          <div className="absolute inset-y-0 right-0 pr-3.5 sm:pr-4 flex items-center pointer-events-none">
                            <ChevronDown size={18} className="text-[#7379f0]" />
                          </div>
                        </div>
                      </div>

                      {formData.slotId === "custom" && (
                        <Input
                          label="Custom Time *"
                          aria-label="Select Custom Time"
                          type="time"
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          required
                          icon={Clock}
                          className="cursor-pointer"
                        />
                      )}
                    </div>
                  ) : (
                    <Input
                      label="Preferred Time *"
                      aria-label="Select Time"
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      icon={Clock}
                      className="cursor-pointer"
                    />
                  )}
                </div>

                {/* ── 3D BEVELED WHATSAPP SUBMIT BUTTON ── */}
                <button
                  type="submit"
                  className="w-full mt-2 sm:mt-4 py-4 sm:py-[18px] px-6 rounded-2xl transform transition-all duration-300 flex items-center justify-center gap-2.5 sm:gap-3 text-base sm:text-lg font-black text-white bg-gradient-to-r from-[#10b981] via-[#16a34a] to-[#059669] shadow-[0_18px_36px_-10px_rgba(5,150,105,0.55),inset_0_1px_0_rgba(255,255,255,0.35)] hover:shadow-[0_22px_44px_-8px_rgba(5,150,105,0.68)] hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer border-b-[4px] border-emerald-900/45"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="white" className="w-6 h-6 shrink-0 drop-shadow-md">
                    <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.13 6.742 3.046 9.378L1.054 31.29l6.118-1.958A15.9 15.9 0 0016.004 32C24.826 32 32 24.822 32 16S24.826 0 16.004 0zm9.336 22.594c-.39 1.1-1.932 2.012-3.182 2.278-.856.18-1.974.324-5.738-1.234-4.816-1.994-7.912-6.878-8.152-7.196-.232-.318-1.934-2.578-1.934-4.916s1.224-3.486 1.658-3.964c.434-.478.95-.598 1.266-.598.316 0 .63.004.906.016.29.014.68-.11 1.064.812.39.94 1.328 3.242 1.444 3.478.116.236.194.512.038.83-.156.318-.234.516-.468.796-.234.278-.492.622-.702.834-.234.236-.478.492-.206.964.274.472 1.216 2.006 2.61 3.25 1.792 1.6 3.304 2.096 3.774 2.33.47.234.746.196 1.02-.118.274-.316 1.178-1.374 1.492-1.846.316-.472.63-.39 1.064-.234.434.156 2.748 1.296 3.218 1.532.47.236.784.354.9.55.116.194.116 1.138-.274 2.236z"/>
                  </svg>
                  <span>Confirm Appointment via WhatsApp</span>
                </button>
                {submittedConfirmation && (
                  <div
                    role="status"
                    className="mt-3 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs font-bold text-emerald-900 shadow-sm"
                  >
                    <span>
                      Appointment registered (Ref: <strong className="font-mono">{submittedConfirmation.appointmentId}</strong>). Email &amp; WhatsApp alerts sent to our care team.
                    </span>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <a
                        href={submittedConfirmation.waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold transition"
                      >
                        Open WhatsApp
                      </a>
                      <Link
                        prefetch={false}
                        href={`/pay-online?service=${encodeURIComponent(formData.test)}&name=${encodeURIComponent(formData.name.trim())}&phone=${encodeURIComponent(formData.mobile.trim())}&ref=${encodeURIComponent(submittedConfirmation.appointmentId)}`}
                        className="inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold transition"
                      >
                        Pay Online (UPI / Bank)
                      </Link>
                    </div>
                  </div>
                )}
              </form>

              {/* ══════════════════════════════════════════════════ */}
              {/* ACCREDITATIONS — PLUM-INDIGO BRAND GLASS          */}
              {/* ══════════════════════════════════════════════════ */}
              <div className="mt-7 sm:mt-8 rounded-2xl sm:rounded-3xl overflow-hidden relative bg-[linear-gradient(135deg,#161130_0%,#26194d_55%,#3a174a_100%)] shadow-[0_18px_40px_-14px_rgba(38,25,77,0.45)] border border-white/15">
                <div className="h-[2px] w-full bg-header-footer-gradient opacity-80" />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-10 pointer-events-none"
                  style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.35) 1px, transparent 1px)", backgroundSize: "20px 20px" }}
                />

                <div className="relative z-10 px-3 py-5 sm:p-7">
                  <h4 className="text-center text-white/95 text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] mb-4 sm:mb-5 flex items-center justify-center gap-2">
                    <CheckCircle2 size={15} className="text-amber-300" /> Accredited by National Bodies
                  </h4>
                  <div className="grid grid-cols-5 sm:flex sm:flex-wrap sm:justify-center gap-2 sm:gap-6 md:gap-8">
                    {ACCREDITATIONS.map((acc, index) => {
                      const certUrl = CERTIFICATE_MAP[acc.title.toUpperCase()] || CERTIFICATE_MAP[acc.title];
                      return (
                        <button
                          key={index}
                          type="button"
                          onClick={() => certUrl && setActiveCert({ url: certUrl, title: `${acc.title} Certificate — Henotic Diagnostics` })}
                          className={`flex flex-col items-center group ${certUrl ? 'cursor-pointer' : 'cursor-default'}`}
                          aria-label={certUrl ? `View ${acc.title} certificate` : acc.title}
                          title={certUrl ? `Click to view ${acc.title} Certificate` : acc.title}
                        >
                          <div className="w-full max-w-[52px] sm:max-w-none aspect-square sm:w-16 sm:h-16 md:w-[72px] md:h-[72px] bg-white rounded-xl sm:rounded-2xl flex items-center justify-center p-1.5 sm:p-2.5 mb-1.5 sm:mb-2 shadow-[0_10px_24px_-6px_rgba(0,0,0,0.45)] transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_14px_28px_-6px_rgba(238,114,174,0.45)] group-active:scale-95 border border-white/60">
                            <Image width={56} height={56} src={acc.img} alt="" sizes="80px" quality={75} className="w-full h-full object-contain" />
                          </div>
                          <span className="text-[9px] sm:text-[11px] font-black text-white/75 tracking-wider uppercase group-hover:text-white transition-colors">{acc.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Certificate Viewer Lightbox */}
    {activeCert && (
      <CertificateViewer
        src={activeCert.url}
        alt={activeCert.title}
        onClose={() => setActiveCert(null)}
      />
    )}
    </>
  );
}