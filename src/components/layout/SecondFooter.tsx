import React from "react";
import Link from "next/link";
import {
  ChevronRight,
  Compass,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";

const PRIMARY_HUBS = [
  {
    name: "Navi Mumbai Hub",
    href: "/city/navi-mumbai",
    badge: "27 Centres",
    sub: "Kharghar HQ, Vashi, Nerul, Seawoods, CBD Belapur",
  },
  {
    name: "Mumbai Central & Suburbs",
    href: "/city/mumbai",
    badge: "35 Centres",
    sub: "Bandra, Andheri, Dadar, Chembur, Ghatkopar, Powai, Borivali",
  },
  {
    name: "Pune & PCMC Network",
    href: "/city/pune",
    badge: "41 Centres",
    sub: "Kothrud, Baner, Wakad, Kalyani Nagar, Kharadi, Hadapsar",
  },
  {
    name: "Thane West & Ghodbunder",
    href: "/city/thane",
    badge: "21 Centres",
    sub: "Majiwada, Naupada, Khopat, Kolshet, Kasarvadavali",
  },
];

const EXTENDED_HUBS = [
  {
    name: "Panvel Gateway",
    href: "/city/panvel",
    sub: "Old & New Panvel, Kamothe, Roadpali",
  },
  {
    name: "Kalyan-Dombivli",
    href: "/city/kalyan-dombivli",
    sub: "Kalyan, Dombivli, Ulhasnagar, Badlapur",
  },
  {
    name: "Pimpri-Chinchwad",
    href: "/city/pimpri-chinchwad",
    sub: "Pimpri, Chinchwad, Bhosari, Nigdi",
  },
  {
    name: "Mira-Bhayandar",
    href: "/city/mira-bhayandar",
    sub: "Mira Road, Bhayandar, Vasai, Virar",
  },
  {
    name: "Raigad District",
    href: "/city/raigad",
    sub: "Alibag, Karjat, Pen, Uran, Khopoli",
  },
];

const MUMBAI_CORRIDORS = [
  { name: "South Mumbai", href: "/services/mri-services/mri-scan/south-mumbai" },
  { name: "Central Suburbs", href: "/services/mri-services/mri-scan/central-suburbs-mumbai" },
  { name: "Western Suburbs", href: "/services/mri-services/mri-scan/western-suburbs-mumbai" },
  { name: "Eastern Suburbs", href: "/services/mri-services/mri-scan/eastern-suburbs-mumbai" },
];

const SERVICE_DEPARTMENTS = [
  { name: "MRI Services", href: "/services/mri-services" },
  { name: "CT Scan Services", href: "/services/ct-scans" },
  { name: "PET-CT & Nuclear", href: "/services/pet-ct-scans" },
  { name: "Ultrasound & USG", href: "/services/ultrasound-sonography" },
  { name: "Pregnancy & Fetal", href: "/services/pregnancy-fetal-medicine" },
  { name: "Doppler Studies", href: "/services/doppler-studies" },
  { name: "Pathology & Blood", href: "/services/pathology-lab-tests" },
  { name: "Health Checkups", href: "/services/health-checkups" },
  { name: "Bone Health & DEXA", href: "/services/bone-health" },
  { name: "Liquid Biopsy NGS", href: "/services/liquid-biopsy" },
  { name: "Cardiology", href: "/services/cardiology" },
  { name: "Breast Imaging", href: "/services/breast-imaging" },
  { name: "Women's & Fertility", href: "/services/womens-fertility" },
  { name: "Liver & FibroScan", href: "/services/liver-health/liver-fibrosis-assessment" },
  { name: "Genetic & NIPT", href: "/services/genetic-testing" },
  { name: "Genomic Sequencing", href: "/services/genomic-sequencing" },
  { name: "Microbiome Testing", href: "/services/microbiome-testing" },
  { name: "Urology Diagnostics", href: "/services/urology-tests" },
  { name: "Diagnostic Centers", href: "/services/diagnostic-services" },
];

const FLAGSHIP_TESTS = [
  { name: "3.0T MRI Scan", href: "/services/mri-services/mri-scan" },
  { name: "128-Slice CT Scan", href: "/services/ct-scan" },
  { name: "Whole Body PET-CT", href: "/services/pet-ct" },
  { name: "Ultrasound & USG", href: "/services/ultrasound-sonography" },
  { name: "Pregnancy Sonography", href: "/services/pregnancy-fetal-medicine/pregnancy-sonography" },
  { name: "Color Doppler", href: "/services/doppler-studies/color-doppler" },
  { name: "Digital Mammography", href: "/services/breast-imaging/mammography" },
  { name: "Follicular Study & Fertility", href: "/services/womens-fertility/follicular-study" },
  { name: "HRCT Chest Scan", href: "/services/hrct-chest" },
  { name: "2D Echocardiography", href: "/services/2d-echo" },
  { name: "Liver FibroScan", href: "/services/liver-health/liver-fibrosis-assessment/liver-fibroscan" },
  { name: "DEXA Bone & Body Fat", href: "/services/bone-health/dexa-bone-scan" },
  { name: "Liquid Biopsy NGS (ctDNA)", href: "/services/liquid-biopsy/liquid-biopsy-ngs" },
  { name: "Prenatal Testing (NIPT) Hub", href: "/services/prenatal-testing" },
  { name: "NIPT Prenatal Test", href: "/services/prenatal-testing/nipt-test" },
  { name: "Allergy Testing Hub", href: "/services/allergy-testing" },
  { name: "Allergy Blood Test (IgE)", href: "/services/allergy-testing/allergy-blood-test" },
  { name: "Full Body Checkup", href: "/services/health-checkups/full-body-checkup" },
  { name: "Health Checkup Packages", href: "/services/health-checkups" },
  { name: "Pathology Blood Tests", href: "/services/pathology-lab-tests/blood-test" },
  { name: "Thyroid Profile", href: "/services/pathology-lab-tests/thyroid-test" },
];

const DIRECT_ACCESS_LINKS = [
  { name: "All 399+ Services", href: "/services" },
  { name: "350+ Service Locations", href: "/locations" },
  { name: "All 9 City Hubs", href: "/city" },
  { name: "Price Transparency", href: "/pricing" },
  { name: "Compare Tests", href: "/compare" },
  { name: "Doctors & Radiologists", href: "/doctors" },
  { name: "Health Conditions", href: "/conditions" },
  { name: "HTML Sitemap", href: "/sitemap" },
];

const NETWORK_STATS = [
  "399+ Diagnostic Services",
  "18 Clinical Specialties",
  "9 City Diagnostic Hubs",
  "350+ PIN Codes Covered",
];

export default function SecondFooter() {
  return (
    <section
      aria-label="Regional Diagnostic Network & Full Directory Navigation"
      className="relative overflow-hidden text-white py-14 md:py-20 font-sans bg-header-footer-gradient border-t border-b border-white/30"
    >
      {/* Contrast Scrim & Luminous Ambient Glows keeping exact Header/Footer Rose-Pink to Periwinkle-Indigo Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(24, 12, 52, 0.42) 0%, rgba(30, 16, 62, 0.28) 55%, rgba(20, 12, 48, 0.14) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-pink-300/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-indigo-300/20 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Top Authority Heading & Network Coverage Stats */}
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/25 backdrop-blur-md text-white text-[11px] sm:text-xs font-extrabold uppercase tracking-widest mb-3.5 shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-200 shrink-0" aria-hidden="true" />
            <span>NABL • ISO • AERB • PCPNDT Regional Diagnostic Network</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight drop-shadow-sm">
            Accredited Centers &amp; Diagnostic Services Across Mumbai, Navi Mumbai, Thane &amp; Pune
          </h2>
          <p className="mt-2.5 text-white/90 text-sm md:text-base font-medium max-w-3xl mx-auto leading-relaxed">
            Explore all 18 clinical departments, 399+ diagnostic investigations, 9 city hubs, and 350+ home-collection PIN codes.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {NETWORK_STATS.map((stat) => (
              <span
                key={stat}
                className="px-3.5 py-1 rounded-full bg-black/20 border border-white/20 text-[11px] font-bold tracking-wide text-white/95 backdrop-blur-sm"
              >
                {stat}
              </span>
            ))}
          </div>
        </div>

        {/* Main 12-Column Frosted Glass Navigation Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT COLUMN (5 cols): All 9 City & Regional Hubs + Mumbai Corridors */}
          <div className="lg:col-span-5 sf2-card flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between gap-3 mb-4 pb-3.5 border-b border-white/20">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-amber-200" aria-hidden="true" />
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-white tracking-tight">
                    City &amp; Regional Hubs
                  </h3>
                </div>
                <Link
                  href="/locations"
                  prefetch={false}
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-200 hover:text-white transition-colors shrink-0"
                >
                  <span>350+ Areas</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              {/* Primary 4 Major City Hubs */}
              <ul className="space-y-2.5">
                {PRIMARY_HUBS.map((hub) => (
                  <li key={hub.href}>
                    <Link href={hub.href} prefetch={false} className="sf2-hub group">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-white group-hover:text-amber-200 text-sm transition-colors">
                          {hub.name}
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="px-2 py-0.5 rounded-full bg-white/15 border border-white/20 text-[10px] font-extrabold text-white/95">
                            {hub.badge}
                          </span>
                          <ChevronRight
                            className="w-4 h-4 text-white/85 group-hover:text-white group-hover:translate-x-0.5 transition-all"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                      <p className="text-xs text-white/75 mt-1 leading-snug">{hub.sub}</p>
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Extended 5 Regional Hubs (Balanced 2-col grid with full-width 5th item) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-2.5">
                {EXTENDED_HUBS.map((hub, idx) => (
                  <Link
                    key={hub.href}
                    href={hub.href}
                    prefetch={false}
                    className={`sf2-hub group ${idx === EXTENDED_HUBS.length - 1 ? "sm:col-span-2" : ""}`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="font-bold text-white group-hover:text-amber-200 text-xs sm:text-sm transition-colors">
                        {hub.name}
                      </span>
                      <ChevronRight
                        className="w-3.5 h-3.5 text-white/85 group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-[11px] text-white/75 mt-0.5 leading-snug">{hub.sub}</p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Regional Corridors & Full Directory Shortcuts */}
            <div className="pt-4 border-t border-white/20 space-y-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {MUMBAI_CORRIDORS.map((corridor) => (
                  <Link
                    key={corridor.href}
                    href={corridor.href}
                    prefetch={false}
                    aria-label={`MRI Scan in ${corridor.name}`}
                    className="px-2.5 py-1 rounded-full bg-black/20 border border-white/15 hover:bg-white/20 hover:border-white/35 text-[11px] font-semibold text-white/90 hover:text-white transition-all"
                  >
                    {corridor.name}
                  </Link>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/city"
                  prefetch={false}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/15 hover:bg-white hover:text-indigo-950 border border-white/25 text-xs font-extrabold text-white transition-all"
                >
                  <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>All 9 City Hubs</span>
                </Link>
                <Link
                  href="/locations"
                  prefetch={false}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white text-indigo-950 hover:bg-amber-100 text-xs font-extrabold shadow-sm transition-all"
                >
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>350+ PIN Codes</span>
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (7 cols): All 18 Service Departments + 18 Flagship Tests */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Card 1: All 18 Diagnostic Service Departments */}
            <div className="sf2-card">
              <div className="flex items-center justify-between gap-3 mb-4 pb-3.5 border-b border-white/20">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                    <Stethoscope className="w-4 h-4 text-amber-200" aria-hidden="true" />
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-white tracking-tight">
                    All 18 Diagnostic Departments
                  </h3>
                </div>
                <Link
                  href="/services"
                  prefetch={false}
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-200 hover:text-white transition-colors shrink-0"
                >
                  <span>All 399+ Services</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SERVICE_DEPARTMENTS.map((dept) => (
                  <Link
                    key={dept.href}
                    href={dept.href}
                    prefetch={false}
                    className="sf2-cat group"
                  >
                    <span className="truncate">{dept.name}</span>
                    <ChevronRight
                      className="w-3.5 h-3.5 text-white/55 group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>

            {/* Card 2: Most Booked Scans, Pathology & Authority Panels */}
            <div className="sf2-card flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4 pb-3.5 border-b border-white/20">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4 text-amber-200" aria-hidden="true" />
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-white tracking-tight">
                      Most Booked Tests &amp; Authority Panels
                    </h3>
                  </div>
                  <Link
                    href="/pricing"
                    prefetch={false}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-200 hover:text-white transition-colors shrink-0"
                  >
                    <span>View Pricing</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {FLAGSHIP_TESTS.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      prefetch={false}
                      className="sf2-mod group"
                    >
                      <span className="truncate">{service.name}</span>
                      <ChevronRight
                        className="w-3 h-3 text-white/45 group-hover:text-white transition-colors shrink-0"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Direct Access Pill Bar + 24x7 Helpline CTA */}
        <div className="mt-6 sf2-card !p-4 sm:!p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
            {DIRECT_ACCESS_LINKS.map((nav) => (
              <Link key={nav.href} href={nav.href} prefetch={false} className="sf2-nav">
                <span>{nav.name}</span>
                <ChevronRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </Link>
            ))}
          </div>

          <a
            href="tel:08879327184"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-indigo-950 hover:bg-amber-100 text-xs sm:text-sm font-black shadow-lg transition-all shrink-0"
          >
            <PhoneCall className="w-4 h-4 text-pink-600 shrink-0" aria-hidden="true" />
            <span>24×7 Desk: 088793 27184</span>
          </a>
        </div>
      </div>
    </section>
  );
}
