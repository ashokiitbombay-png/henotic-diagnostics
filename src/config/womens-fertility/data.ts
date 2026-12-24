import type {
  FertilityCarePackage,
  FertilityClinicalReference,
  FertilityCrossEcosystemHub,
  FertilityCyclePhase,
  FertilityDoctor,
  FertilityPillar,
  FertilityPrepCard,
  FertilitySanctuaryStage,
  FertilityScanMethod,
  FertilityServiceItem,
  FertilityTestimonial,
  FollicleMilestoneVisit,
  HsgVsSsgRow,
} from './types';

export const FERTILITY_PHONE_DISPLAY = '088793 27184';
export const FERTILITY_PHONE_HREF = 'tel:+918879327184';
export const FERTILITY_LIVE_SITE_ORIGIN = 'https://www.henoticdiagnostics.com';
export const FERTILITY_GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/6J463EV2yW53ExF19';
export const FERTILITY_GBP_PROFILE_URL = 'https://share.google/3vG7yE2b6Q2r9pX5a';

export const FERTILITY_SERVICE_AREAS = [
  'Kharghar',
  'Panvel',
  'CBD Belapur',
  'Kamothe',
  'Kalamboli',
  'Vashi',
  'Nerul',
  'Seawoods',
  'Airoli',
  'South Mumbai',
  'Central Suburbs',
  'Western Suburbs',
  'Thane',
  'Pune',
  'Raigad',
];

export const FERTILITY_BOOKING_TIME_SLOT_GROUPS = [
  {
    id: 'early-morning',
    label: 'Early Morning',
    shortLabel: 'Early AM',
    window: '7:30 AM – 9:30 AM',
    badge: 'Cycle Priority',
    slots: ['07:30 AM', '08:00 AM', '08:45 AM'],
  },
  {
    id: 'morning',
    label: 'Morning',
    shortLabel: 'Morning',
    window: '9:30 AM – 12:30 PM',
    badge: 'Most Popular',
    slots: ['09:30 AM', '10:30 AM', '11:30 AM'],
  },
  {
    id: 'afternoon',
    label: 'Afternoon',
    shortLabel: 'Afternoon',
    window: '12:30 PM – 4:00 PM',
    badge: 'Low Wait',
    slots: ['12:30 PM', '02:00 PM', '03:30 PM'],
  },
  {
    id: 'evening',
    label: 'Evening',
    shortLabel: 'Evening',
    window: '4:00 PM – 7:30 PM',
    badge: 'Post-Work',
    slots: ['04:30 PM', '05:30 PM', '06:30 PM'],
  },
];

// 6 bespoke generated 16:9 clinical images stored in /public/images/fertility/
export const FERTILITY_IMAGES = {
  heroTvsSuite: '/images/fertility/hero-fertility-tvs-suite.jpg',
  cycleConsult: '/images/fertility/follicular-cycle-consultation.jpg',
  hsgSsgSuite: '/images/fertility/tubal-patency-hsg-ssg-suite.jpg',
  hormoneLab: '/images/fertility/reproductive-hormone-blood-lab.jpg',
  pelvicRadiologist: '/images/fertility/pelvic-3d-ultrasound-workstation.jpg',
  wellnessLounge: '/images/fertility/womens-wellness-reception-sanctuary.jpg',
};

/**
 * Resolves any local `/images/fertility/*.jpg` or CDN URL to a fully-qualified
 * HTTPS URL for OpenGraph, Twitter Cards, Schema.org JSON-LD, and XML image sitemaps.
 */
export function toAbsoluteFertilityImageUrl(url: string): string {
  if (!url) return `${FERTILITY_LIVE_SITE_ORIGIN}${FERTILITY_IMAGES.heroTvsSuite}`;
  if (/^https?:\/\//i.test(url)) return url;
  return `${FERTILITY_LIVE_SITE_ORIGIN}${url.startsWith('/') ? url : `/${url}`}`;
}

export const METHOD_BADGE: Record<FertilityScanMethod, { label: string; style: string }> = {
  'tvs-us': {
    label: '100% Radiation-Free TVS / TAS',
    style: 'bg-teal-50 text-[#115e59] border-teal-200',
  },
  'ssg-saline': {
    label: 'Radiation-Free Saline Patency',
    style: 'bg-emerald-50 text-emerald-900 border-emerald-200',
  },
  'hsg-xray': {
    label: 'Low-Dose Digital Fluoroscopy',
    style: 'bg-orange-50 text-[#c2410c] border-orange-200',
  },
  combined: {
    label: 'Multi-Modality Ultrasound + Lab',
    style: 'bg-amber-50 text-amber-900 border-amber-200',
  },
};

export const FERTILITY_PILLARS: FertilityPillar[] = [
  {
    id: 'cycle-ovulation',
    code: 'PILLAR 01',
    shortLabel: 'Follicular & Ovulation (4)',
    title: 'Follicular & Ovulation Cycle Tracking',
    tagline: 'Precision serial ultrasound mapping dominant egg growth & lining',
    overview:
      'Fast, punctual, female-led transvaginal ultrasound visits tracking Antral Follicle Count (AFC), daily dominant follicle millimeter growth, Grade-A trilaminar endometrium, and confirmed egg release — relayed straight to your gynecologist or IVF specialist.',
    count: 4,
    qualityBadge: 'Zero Radiation • 20-Min Relay',
    bannerImage: FERTILITY_IMAGES.heroTvsSuite,
    bannerAlt: "Sunlit private women's fertility ultrasound suite",
    accentPill: 'bg-teal-50 text-[#115e59] border-teal-200',
  },
  {
    id: 'fertility-pelvic',
    code: 'PILLAR 02',
    shortLabel: 'Fertility & Pelvic Scans (4)',
    title: 'Baseline Fertility, Gynecology & Pelvic Evaluation',
    tagline: 'Uterus, ovaries, PCOS criteria, fibroids, cysts & ovarian reserve',
    overview:
      'High-resolution 2D/3D gynecological ultrasound assessing uterine cavity shape, fibroids, polyps, endometriosis, ovarian cysts, Antral Follicle Count (AFC), and pelvic vascular flow — paired cleanly with AMH, TSH & reproductive blood panels.',
    count: 4,
    qualityBadge: 'Female MD Led • 3D Pelvic Clarity',
    bannerImage: FERTILITY_IMAGES.pelvicRadiologist,
    bannerAlt: 'Senior female radiologist reviewing high-resolution pelvic ultrasound scans',
    accentPill: 'bg-orange-50 text-[#c2410c] border-orange-200',
  },
  {
    id: 'tubal-reproductive',
    code: 'PILLAR 03',
    shortLabel: 'HSG, SSG & Screening (3)',
    title: 'Tubal Patency (HSG / SSG) & Reproductive Screening',
    tagline: 'Gentle Day 7–10 fallopian tube evaluation & preconception wellness',
    overview:
      'Dignified, comfort-first evaluation of fallopian tube openness via either radiation-free Saline Sonosalpingography (SSG) or low-dose Digital Hysterosalpingography (HSG), alongside complete preconception screening for couples.',
    count: 3,
    qualityBadge: 'Gentle Protocol • Day 7–10 Window',
    bannerImage: FERTILITY_IMAGES.hsgSsgSuite,
    bannerAlt: 'Modern spotless tubal patency HSG and SSG diagnostic suite',
    accentPill: 'bg-amber-50 text-amber-900 border-amber-200',
  },
];

const BASE = '/services/womens-fertility';

export const ALL_FERTILITY_SERVICES: FertilityServiceItem[] = [
  // ── PILLAR 01: Follicular & Ovulation Cycle Tracking (4) ───────────────────
  {
    id: 'fer-01',
    slug: 'follicular-study',
    code: 'FER-01',
    name: 'Follicular Study',
    href: `${BASE}/follicular-study`,
    pillarSlug: 'follicular-study',
    canonicalUrl: `${FERTILITY_LIVE_SITE_ORIGIN}${BASE}/follicular-study`,
    pillarId: 'cycle-ovulation',
    scanMethod: 'tvs-us',
    tagline: 'Serial millimeter-accurate tracking of egg maturation & uterine lining',
    shortDesc:
      'Short, gentle transvaginal ultrasound visits every 2–3 days tracking dominant follicle growth (18–22 mm), trilaminar endometrial thickness, and confirmed ovulation.',
    clinicalOverview:
      'A Follicular Study is the gold-standard non-invasive map for timing natural conception, medicated ovulation induction (Letrozole/Clomid), or IUI procedures. Performed inside our quiet female-led Kharghar suite, each scan measures bilateral ovary response, follicle diameter, endometrial triple-line pattern, and free fluid in the Pouch of Douglas — delivered via instant WhatsApp PDF to you and your gynecologist.',
    cycleWindow: 'Starts Day 2–3 or Day 8–9 • Repeated till rupture',
    radiationFree: true,
    examDuration: '10–12 Minutes / visit',
    reportTurnaround: '15–30 Minutes (Instant Relay)',
    priceHint: '₹700 – ₹950 / visit',
    bladderPrep: 'Empty bladder just before TVS scan',
    parametersEvaluated: [
      'Dominant Follicle Exact Mean Diameter (mm)',
      'Secondary Cohort Follicles & Ovarian Response',
      'Endometrial Thickness (mm) & Triple-Line Grade',
      'Perifollicular / Sub-Endometrial Color Doppler Flow',
      'Follicle Rupture Confirmation & Free Fluid (POD)',
    ],
    whoShouldChoose: [
      'Couples trying to conceive naturally with irregular or unpredictable cycles',
      'Patients on Letrozole, Clomiphene, or gonadotropin fertility induction',
      'Intrauterine Insemination (IUI) cycles requiring exact trigger-shot timing',
      'Monitoring suspected PCOS anovulation or thin uterine lining',
    ],
    prepSteps: [
      'Note Day 1 of your last menstrual bleeding (LMP) when scheduling your first scan.',
      'Empty your bladder right before entering the suite for comfortable TVS clarity.',
      "Carry your gynecologist's fertility medication list and prior cycle scan sheets.",
      'Morning slots keep repeat cycle visits effortless before work.',
    ],
    ivfRelayHighlights: [
      'Serial tabular sheet lists every visit date, cycle day, follicle mm & ET grade side-by-side.',
      'Instant WhatsApp PDF relay reaches your fertility specialist within 20 minutes.',
      'Strict ethical & statutory compliance — supportive, private, zero-rush care.',
    ],
    image: FERTILITY_IMAGES.heroTvsSuite,
    imageAlt: 'Private calm fertility ultrasound suite for serial follicular study',
    serviceFaqs: [
      {
        q: 'How many visits does a complete Follicular Study usually take?',
        a: 'Typically 3 to 4 quick scans per cycle — starting around Day 8–9 (or Day 2–3 for medicated/IVF baselines), repeated every 2–3 days until the dominant follicle reaches 18–22 mm and ruptures cleanly.',
      },
      {
        q: 'Is a transvaginal Follicular Study painful?',
        a: 'Most women find it completely painless and far more comfortable than a full-bladder abdominal scan — our female MD Radiologist uses a slender, warmed, sterile-sheathed probe gently for ~5 minutes.',
      },
    ],
  },
  {
    id: 'fer-02',
    slug: 'ovulation-study',
    code: 'FER-02',
    name: 'Ovulation Study',
    href: `${BASE}/follicular-study`,
    pillarSlug: 'follicular-study',
    canonicalUrl: `${FERTILITY_LIVE_SITE_ORIGIN}${BASE}/follicular-study`,
    pillarId: 'cycle-ovulation',
    scanMethod: 'tvs-us',
    tagline: 'Confirming egg maturation, peak fertile window & actual rupture',
    shortDesc:
      'Focused ultrasound series verifying whether your ovary truly releases a mature egg — distinguishing real ovulation from LUF (unruptured follicle) or anovulatory cycles.',
    clinicalOverview:
      'Home urine LH kits only detect a hormone surge — they cannot prove an egg actually released or measure whether your uterine lining is receptive. Our Ovulation Study confirms peak follicular maturity visually, verifies post-surge collapse into a healthy corpus luteum, and checks Pouch of Douglas fluid so every cycle counts accurately.',
    cycleWindow: 'Cycle Day 10–18 (tailored to cycle length)',
    radiationFree: true,
    examDuration: '10–12 Minutes',
    reportTurnaround: '15–30 Minutes',
    priceHint: '₹700 – ₹950 / visit',
    bladderPrep: 'Empty bladder before TVS exam',
    parametersEvaluated: [
      'Pre-Ovulatory Follicle Size & Shape (Round vs Crenated)',
      'Uterine Lining Receptivity (Grade A Triple-Line)',
      'Corpus Luteum Formation & Ring-of-Fire Doppler',
      'Ruling Out Luteinized Unruptured Follicle (LUF)',
      'Minimal Free Pelvic Fluid Post-Rupture',
    ],
    whoShouldChoose: [
      'Women with irregular LH kits or fluctuating cycle lengths',
      "Couples experiencing prolonged trying-to-conceive despite 'timed' months",
      'Confirming first ovulatory response after thyroid, prolactin, or PCOS treatment',
      'Evaluating luteal phase sufficiency alongside Day 21 Serum Progesterone',
    ],
    prepSteps: [
      'Share your typical cycle length (e.g., 28 vs 35 days) to time visits accurately.',
      'Empty your bladder right before your transvaginal scan.',
      'Bring any LH ovulation strip photos or basal temperature logs if tracking.',
    ],
    ivfRelayHighlights: [
      'Clear written confirmation distinguishing impending, completed, or absent ovulation.',
      'Optional same-day Serum Progesterone or LH blood draw right inside our lab.',
      'Private female-led reporting overseen by Dr. Prathibha Patil (MD, DNB).',
    ],
    image: FERTILITY_IMAGES.heroTvsSuite,
    imageAlt: 'Modern ultrasound suite performing radiation-free ovulation studies',
    serviceFaqs: [
      {
        q: "Can a home ovulation strip turn positive even if the egg doesn't release?",
        a: 'Yes — occasionally in PCOS or LUF, an LH surge happens without full follicle rupture. Ultrasound Ovulation Study visually confirms whether the egg actually released.',
      },
      {
        q: 'What is the ideal follicle size just before ovulation?',
        a: 'Mature pre-ovulatory follicles typically measure 18–22 mm in natural cycles, paired ideally with a 7–11 mm Grade-A triple-line endometrium.',
      },
    ],
  },
  {
    id: 'fer-03',
    slug: 'ovulation-monitoring',
    code: 'FER-03',
    name: 'Ovulation Monitoring',
    href: `${BASE}/follicular-study`,
    pillarSlug: 'follicular-study',
    canonicalUrl: `${FERTILITY_LIVE_SITE_ORIGIN}${BASE}/follicular-study`,
    pillarId: 'cycle-ovulation',
    scanMethod: 'tvs-us',
    tagline: 'Scheduled multi-day tracking synced with your gynecologist or IUI clinic',
    shortDesc:
      'Streamlined repeat-visit cycle tracking designed for busy working women — priority morning slots, cumulative growth charts, and rapid doctor WhatsApp updates.',
    clinicalOverview:
      'Consistent timing makes ovulation induction safe and effective. Our Ovulation Monitoring workflow gives you dedicated morning appointments with minimal waiting, cumulative side-by-side follicle tables, Doppler vascular grading, and immediate digital relay to prevent both missed fertile windows and over-stimulation.',
    cycleWindow: 'Day 8–16 serial appointments (every 48 hrs)',
    radiationFree: true,
    examDuration: '10 Minutes (Express Priority)',
    reportTurnaround: '15–20 Minutes via WhatsApp',
    priceHint: '₹2,400 – ₹3,200 (Full Cycle Pack)',
    bladderPrep: 'Empty bladder before scan',
    parametersEvaluated: [
      'Growth Velocity Tracking (~1.5–2 mm/day expected)',
      'Multi-Follicle Count Safety Check (Multiple Pregnancy Prevention)',
      'Endometrial Vascular Zone (Applebaum Criteria I–IV)',
      'Exact hCG Trigger-Day Readiness Verification',
      'Post-Trigger Rupture Confirmation',
    ],
    whoShouldChoose: [
      'Patients needing hassle-free repeat morning scans before office hours',
      'IUI cycles balancing medication dosage adjustments safely',
      'Women monitored for twin-risk reduction when taking fertility tablets',
      'Couples coordinating out-of-station travel around peak fertile days',
    ],
    prepSteps: [
      'Book the entire cycle pack upfront to lock consistent morning slots.',
      'Track Day 1 LMP and exact days fertility tablets/injections were taken.',
      'Empty bladder right before each quick 10-minute TVS check.',
    ],
    ivfRelayHighlights: [
      'Unified multi-date report PDF lets doctors spot slow growth or ready-to-trigger peaks instantly.',
      'Continuity of measurement by the same senior female radiologist team cuts inter-observer error.',
      'Zero awkward waiting alongside general hospital emergency crowds.',
    ],
    image: FERTILITY_IMAGES.cycleConsult,
    imageAlt: 'Doctor discussing serial ovulation monitoring chart with hopeful couple',
    serviceFaqs: [
      {
        q: 'Do I have to wait long for repeat morning Ovulation Monitoring scans?',
        a: 'No — serial fertility patients receive prioritized morning slots so most visits finish completely within 15–20 minutes door-to-door.',
      },
      {
        q: 'Can my IVF clinic in Mumbai or Vashi receive my Kharghar scan reports?',
        a: 'Yes — we send high-resolution structured PDFs and labeled measurement tables directly to you and your doctor on WhatsApp/email immediately after scanning.',
      },
    ],
  },
  {
    id: 'fer-04',
    slug: 'fertility-monitoring',
    code: 'FER-04',
    name: 'Fertility Monitoring',
    href: `${BASE}/follicular-study`,
    pillarSlug: 'follicular-study',
    canonicalUrl: `${FERTILITY_LIVE_SITE_ORIGIN}${BASE}/follicular-study`,
    pillarId: 'cycle-ovulation',
    scanMethod: 'combined',
    tagline: 'Integrated ultrasound & hormone cycle surveillance (Natural, IUI & IVF)',
    shortDesc:
      'Combined reproductive surveillance uniting serial follicle/endometrial ultrasounds with same-day serum LH, Estradiol (E2), Progesterone, and Beta-hCG lab tracking.',
    clinicalOverview:
      'Complex IUI, frozen embryo transfer (FET), and stimulated IVF preparation often require ultrasound scans and morning blood hormones on the exact same day. Henotic Diagnostics unites our serene female-led TVS suite and automated CLIA endocrinology laboratory under one Kharghar roof — giving your fertility specialist synchronized imaging and hormone numbers together.',
    cycleWindow: 'Full Cycle (Day 2 Baseline → Luteal → Beta-hCG)',
    radiationFree: true,
    examDuration: '20 Minutes (Scan + Blood Draw)',
    reportTurnaround: 'Scan: 20 mins • Hormones: 4–6 hrs',
    priceHint: 'Custom Cycle Bundle',
    bladderPrep: 'Empty bladder for TVS • No fasting for LH/E2',
    parametersEvaluated: [
      'Day 2–3 Baseline AFC & Ovarian Cyst Exclusion',
      'Mid-Cycle Follicle Growth + Serum Estradiol (E2) & LH',
      'Endometrial Thickness, Pattern & Sub-Endometrial Doppler',
      'Luteal Phase Serum Progesterone Confirmation',
      'Early Quantitative Beta-hCG Pregnancy Tracking',
    ],
    whoShouldChoose: [
      'IVF & Frozen Embryo Transfer (FET) patients completing local monitoring',
      'Couples wanting ultrasound + blood hormone labs in one single morning trip',
      'Patients needing early monitoring of ovarian hyperstimulation risk (OHSS)',
      'Women combining thyroid/prolactin optimization with active conception cycles',
    ],
    prepSteps: [
      "Bring your IVF clinic's exact cycle monitoring sheet (scan + hormone list).",
      'Pause high-dose biotin supplements 48 hrs before CLIA hormone blood draws.',
      "Schedule early morning (7:30–9:30 AM) so hormone results reach your specialist same afternoon.",
    ],
    ivfRelayHighlights: [
      'Coordinated PACS ultrasound + LIMS hormone lab dispatch prevents split-clinic delays.',
      'Consistent millimeter calibration matching leading Mumbai & Navi Mumbai IVF centers.',
      'Compassionate quiet care respecting the emotional rhythm of fertility treatment.',
    ],
    image: FERTILITY_IMAGES.hormoneLab,
    imageAlt: 'Automated fertility hormone laboratory testing serum Estradiol, LH and AMH',
    serviceFaqs: [
      {
        q: 'Can you coordinate local IVF baseline monitoring for an out-of-area clinic?',
        a: 'Yes — many couples living in Kharghar, Panvel, or Belapur complete baseline AFC, lining checks, and E2/LH draws locally with us and share our reports seamlessly with their IVF specialist.',
      },
      {
        q: 'Do I need to fast before LH, Estradiol, or Progesterone blood tests?',
        a: "No fasting is required for LH, E2, Progesterone, or AMH — morning timing helps synchronize results for your doctor's afternoon medication call.",
      },
    ],
  },

  // ── PILLAR 02: Baseline Fertility, Gynecology & Pelvic Evaluation (4) ──────
  {
    id: 'fer-05',
    slug: 'fertility-scan',
    code: 'FER-05',
    name: 'Fertility Scan',
    href: `${BASE}/fertility-scan`,
    pillarSlug: 'fertility-scan',
    canonicalUrl: `${FERTILITY_LIVE_SITE_ORIGIN}${BASE}/fertility-scan`,
    pillarId: 'fertility-pelvic',
    scanMethod: 'tvs-us',
    tagline: 'Comprehensive baseline ultrasound of uterus, lining, ovaries & AFC',
    shortDesc:
      'First-step high-resolution pelvic ultrasound evaluating Antral Follicle Count (AFC), uterine shape/fibroids, ovarian cysts, endometriosis, and pelvic blood flow.',
    clinicalOverview:
      'Before starting fertility medications or spending months guessing, a dedicated Fertility Scan gives a crystal-clear anatomical foundation. Performed by our senior female MD Radiologist, it maps uterine cavity contour, counts bilateral resting follicles (AFC) to gauge ovarian reserve, checks for silent endometriosis or polyps, and evaluates uterine artery resistance via Color Doppler.',
    cycleWindow: 'Best Day 2–5 (or any day for baseline review)',
    radiationFree: true,
    examDuration: '15–20 Minutes',
    reportTurnaround: '30–45 Minutes',
    priceHint: '₹1,400 – ₹2,200',
    bladderPrep: 'Empty bladder for TVS (mildly full only if TAS advised)',
    parametersEvaluated: [
      'Antral Follicle Count (AFC — Right & Left Ovary)',
      'Ovarian Volume & Rotterdam PCOS Morphology Check',
      'Uterine Size, Position, Fibroids & Adenomyosis',
      'Endometrial Cavity Line & Polyp Screening',
      'Endometriomas (Chocolate Cysts) & Hydrosalpinx Check',
    ],
    whoShouldChoose: [
      'Couples beginning their preconception checkup after 6–12 months of trying',
      'Women aged 30+ wanting proactive ovarian reserve clarity (paired with AMH)',
      'Patients with painful periods, heavy flow, or suspected PCOS/fibroids',
      'Pre-IUI or pre-IVF comprehensive anatomical baseline evaluation',
    ],
    prepSteps: [
      'Day 2–5 of your cycle gives the clearest resting Antral Follicle Count (AFC).',
      'Wear a comfortable two-piece outfit and bring prior pelvic scans or hormone reports.',
      'Share whether you have prior abdominal surgeries, C-sections, or ectopic history.',
    ],
    ivfRelayHighlights: [
      'Structured fertility template explicitly quantifies left/right AFC and ovarian volumes.',
      'Flags silent polyps, septate uterus, or hydrosalpinx early before cycle investments.',
      'Same-day optional AMH, TSH, and Prolactin blood draw available right next door.',
    ],
    image: FERTILITY_IMAGES.pelvicRadiologist,
    imageAlt: 'Senior female radiologist reviewing baseline fertility scan ultrasound',
    serviceFaqs: [
      {
        q: 'What is Antral Follicle Count (AFC) and why does it matter?',
        a: 'AFC counts tiny resting egg follicles (2–9 mm) visible in both ovaries on Day 2–5. Paired with a blood AMH test, it gives a reliable picture of current ovarian reserve.',
      },
      {
        q: 'Does a Fertility Scan check if my fallopian tubes are open?',
        a: 'A standard baseline scan checks for swollen fluid-filled tubes (hydrosalpinx), while confirming open tubes requires a dedicated SSG Test or HSG Test on Days 7–10.',
      },
    ],
  },
  {
    id: 'fer-06',
    slug: 'fertility-assessment',
    code: 'FER-06',
    name: 'Fertility Assessment',
    href: `${BASE}/fertility-scan`,
    pillarSlug: 'fertility-scan',
    canonicalUrl: `${FERTILITY_LIVE_SITE_ORIGIN}${BASE}/fertility-scan`,
    pillarId: 'fertility-pelvic',
    scanMethod: 'combined',
    tagline: 'Complete female fertility imaging + ovarian reserve hormone panel',
    shortDesc:
      'All-in-one baseline diagnostic workup uniting 3D pelvic/AFC ultrasound with AMH, TSH, Prolactin, LH, FSH, HbA1c, and Vitamin D/B12 screening in one visit.',
    clinicalOverview:
      'Our Fertility Assessment replaces 3–4 scattered lab and clinic trips with one coordinated morning visit. By combining structural imaging (uterus, ovaries, AFC, lining, cysts) with precision CLIA hormone profiling (ovarian reserve AMH, thyroid balance, prolactin, metabolic sugar & Vitamin D), you and your gynecologist receive a 360-degree roadmap to plan confidently.',
    cycleWindow: 'Day 2–5 ideal (for synchronized LH/FSH + AFC)',
    radiationFree: true,
    examDuration: '30–40 Minutes (Scan + Blood Draw)',
    reportTurnaround: 'Scan: 45 mins • Labs: Same Day',
    priceHint: '₹3,499 – ₹4,999 (All-In Panel)',
    bladderPrep: 'Empty bladder for TVS • No strict fasting',
    parametersEvaluated: [
      'Day 2–5 Antral Follicle Count (AFC) & Ovarian Volume',
      'Uterine Cavity, Endometrium, Fibroid & Cyst Mapping',
      'Serum AMH (Ovarian Reserve — Cycle Independent)',
      'Day 2–5 FSH, LH & Estradiol (E2) Ratio',
      'Ultra-Sensitive TSH, Prolactin, HbA1c & Vitamin D',
    ],
    whoShouldChoose: [
      'Women or couples wanting a clear baseline before planning pregnancy',
      'Women aged 30–38 evaluating fertility timelines or egg-freezing readiness',
      'Patients with irregular cycles, PCOS symptoms, acne, or thyroid history',
      'Couples seeking unbiased diagnostics before deciding on natural vs IUI/IVF care',
    ],
    prepSteps: [
      'Book between Day 2 and Day 5 of your cycle for optimal LH/FSH + AFC alignment.',
      'Pause high-dose biotin supplements 48–72 hrs before CLIA hormone blood tests.',
      'Arrive calmly 15 minutes early so Prolactin reads accurately without rush-stress.',
    ],
    ivfRelayHighlights: [
      'Single consolidated dossier pairs ultrasound imagery + hormone charts for instant review.',
      'Zero pressure, purely diagnostic transparency — share easily with any specialist you trust.',
      'Optional partner Semen Analysis coordination can be discussed privately at the desk.',
    ],
    image: FERTILITY_IMAGES.cycleConsult,
    imageAlt: 'Female physician reviewing comprehensive fertility assessment dossier with couple',
    serviceFaqs: [
      {
        q: 'Can I book a Fertility Assessment even if I am not ready to conceive right away?',
        a: 'Yes — many women in their late 20s and 30s take a proactive Fertility Assessment simply to understand their ovarian reserve (AMH + AFC) and uterine health for peace of mind.',
      },
      {
        q: 'Is AMH blood testing included alongside the ultrasound?',
        a: 'Yes — our comprehensive Fertility Assessment bundle pairs AMH, LH, FSH, TSH, and Prolactin blood assays directly with your baseline AFC ultrasound.',
      },
    ],
  },
  {
    id: 'fer-07',
    slug: 'gynecology-ultrasound',
    code: 'FER-07',
    name: 'Gynecology Ultrasound',
    href: `${BASE}/gynecology-ultrasound`,
    pillarSlug: 'gynecology-ultrasound',
    canonicalUrl: `${FERTILITY_LIVE_SITE_ORIGIN}${BASE}/gynecology-ultrasound`,
    pillarId: 'fertility-pelvic',
    scanMethod: 'tvs-us',
    tagline: 'Complete pelvic ultrasound for periods, PCOS, fibroids, cysts & pain',
    shortDesc:
      'Radiation-free transabdominal and/or high-resolution transvaginal ultrasound evaluating uterine fibroids, polyps, endometriosis, adenomyosis, ovarian cysts, and PID.',
    clinicalOverview:
      'From heavy painful periods and pelvic pressure to PCOS screening and postmenopausal bleeding checks, our Gynecology Ultrasound delivers crisp diagnostic clarity inside a private, compassionate female-led suite. Transabdominal scanning works gently for unmarried/teen patients or large masses, while high-res TVS reveals fine endometrial and ovarian details.',
    cycleWindow: 'Any day (post-period Day 5–10 ideal for polyps)',
    radiationFree: true,
    examDuration: '15–20 Minutes',
    reportTurnaround: '20–40 Minutes',
    priceHint: '₹1,200 – ₹1,800',
    bladderPrep: 'Full bladder for abdominal • Empty for TVS',
    parametersEvaluated: [
      'Uterine Dimensions, Myometrial Fibroids & Adenomyosis',
      'Endometrial Thickness, Vascularity & Polyp Screening',
      'Ovarian Cysts (Simple, Hemorrhagic, Dermoid, Endometrioma)',
      'Polycystic Ovary (PCOS) Volume & Follicle Distribution',
      'Adnexal Masses, Hydrosalpinx & Free Pelvic Fluid',
    ],
    whoShouldChoose: [
      'Irregular, missed, heavy, or unusually painful menstrual cycles',
      'Suspected PCOS/PCOD, pelvic bloating, or lower abdominal discomfort',
      'Routine monitoring of known uterine fibroids or benign ovarian cysts',
      'Postmenopausal bleeding checks or confirming IUD (Copper-T) position',
    ],
    prepSteps: [
      'For abdominal (TAS) scans — especially teens/unmarried women — drink 3–4 glasses of water 45 mins prior.',
      'For transvaginal (TVS) scans, simply empty your bladder right before entering the suite.',
      'Female MD Radiologist confirms which gentle approach best suits your comfort level.',
    ],
    ivfRelayHighlights: [
      'Clear FIGO fibroid mapping and IOTA-style ovarian cyst classification for gynecologists.',
      'Immediate verbal reassurance plus structured PDF delivered on WhatsApp before you leave.',
      '100% respectful privacy with female attendant present throughout.',
    ],
    image: FERTILITY_IMAGES.heroTvsSuite,
    imageAlt: 'Private female-led gynecology ultrasound suite in Kharghar',
    serviceFaqs: [
      {
        q: 'Is an internal (TVS) ultrasound mandatory for unmarried women?',
        a: 'No — for adolescents and unmarried women, we perform a comfortable external transabdominal (TAS) pelvic ultrasound over the lower tummy with a full bladder. TVS is never done without comfort and consent.',
      },
      {
        q: 'Which cycle days are best if my doctor suspects a uterine polyp?',
        a: 'Just after your period ends (Days 5–10), the uterine lining is thin and flat — making tiny endometrial polyps stand out clearly.',
      },
    ],
  },
  {
    id: 'fer-08',
    slug: 'pelvic-scan-for-fertility',
    code: 'FER-08',
    name: 'Pelvic Scan For Fertility',
    href: `${BASE}/fertility-scan`,
    pillarSlug: 'fertility-scan',
    canonicalUrl: `${FERTILITY_LIVE_SITE_ORIGIN}${BASE}/fertility-scan`,
    pillarId: 'fertility-pelvic',
    scanMethod: 'tvs-us',
    tagline: 'Targeted uterine, cavity, endometrial & ovarian Doppler mapping',
    shortDesc:
      'Pre-conception focused pelvic imaging checking subtle anatomical barriers — fibroids touching the cavity, septum, thin lining, hydrosalpinx, or endometriosis.',
    clinicalOverview:
      'Unlike a quick general pelvic check, a Pelvic Scan For Fertility evaluates every structural and vascular factor tied to implantation and pregnancy readiness. Using high-resolution 2D/3D probes and Color Doppler, Dr. Prathibha Patil maps endometrial blood flow, cavity contour, submucous fibroids, adnexal adhesions, and ovarian reserve cleanly.',
    cycleWindow: 'Day 2–5 (AFC) or Day 5–10 (Cavity/Polyp Check)',
    radiationFree: true,
    examDuration: '15–25 Minutes',
    reportTurnaround: '30–45 Minutes',
    priceHint: '₹1,400 – ₹2,400',
    bladderPrep: 'Empty bladder for TVS (water if TAS requested)',
    parametersEvaluated: [
      '3D Uterine Cavity Shape (Ruling Out Septum / Bicornuate)',
      'Submucosal / Intramural Fibroids Near Implantation Zone',
      'Endometrial Thickness, Layering & Uterine Artery PI',
      'Ovarian Accessibility, AFC Count & Endometrioma Check',
      'Signs of Chronic Pelvic Adhesions or Hydrosalpinx',
    ],
    whoShouldChoose: [
      'Couples experiencing recurrent implantation failure or early losses',
      'Pre-transfer clearance before Frozen Embryo Transfer (FET)',
      'Patients with prior C-section checking scar niche (isthmocele)',
      'Women preparing for hysteroscopy, laparoscopy, or fertility induction',
    ],
    prepSteps: [
      'Share any history of miscarriage, ectopic pregnancy, D&C, or C-section.',
      'Empty your bladder just before entering the suite for crisp internal resolution.',
      'Bring prior pelvic scans or surgical summaries for direct comparison.',
    ],
    ivfRelayHighlights: [
      'Documents exact cavity measurements & scar integrity critical for safe embryo transfer.',
      'Uterine artery Doppler PI indicates implantation blood-flow receptivity.',
      'Same-day consultation clarity removes weeks of second-guessing.',
    ],
    image: FERTILITY_IMAGES.pelvicRadiologist,
    imageAlt: 'Female MD radiologist evaluating targeted pelvic fertility imaging',
    serviceFaqs: [
      {
        q: 'What is the difference between a regular pelvic scan and a Pelvic Scan For Fertility?',
        a: 'A fertility-focused scan adds quantitative Antral Follicle Count (AFC), uterine artery Doppler flow, cavity-shape/septum assessment, scar-niche inspection, and implantation-zone mapping.',
      },
      {
        q: 'Can it detect a previous C-section scar defect (isthmocele)?',
        a: 'Yes — high-resolution transvaginal imaging carefully inspects the lower uterine segment scar to evaluate residual muscle thickness and fluid pooling before future pregnancy.',
      },
    ],
  },

  // ── PILLAR 03: Tubal Patency (HSG / SSG) & Reproductive Screening (3) ──────
  {
    id: 'fer-09',
    slug: 'reproductive-health-screening',
    code: 'FER-09',
    name: 'Reproductive Health Screening',
    href: `${BASE}/reproductive-health-screening`,
    pillarSlug: 'reproductive-health-screening',
    canonicalUrl: `${FERTILITY_LIVE_SITE_ORIGIN}${BASE}/reproductive-health-screening`,
    pillarId: 'tubal-reproductive',
    scanMethod: 'combined',
    tagline: 'Holistic preconception, hormonal, infectious & wellness screening',
    shortDesc:
      "Preventive women's reproductive checkup blending gynecological pelvic ultrasound with thyroid, prolactin, HbA1c, CBC, Vitamin D/B12, rubella immunity & hormone labs.",
    clinicalOverview:
      'Optimal reproductive wellness supports regular cycles, healthy pregnancy outcomes, and long-term vitality — whether planning a baby soon or simply investing in preventive health. Our coordinated screening catches quiet thyroid imbalances, anemia, PCOS traits, vitamin depletion, and silent infections early in one calm morning visit.',
    cycleWindow: 'Any cycle day (Day 2–5 if adding LH/FSH)',
    radiationFree: true,
    examDuration: '30–40 Minutes',
    reportTurnaround: 'Same Day (Scan + Blood PDFs)',
    priceHint: '₹2,999 – ₹4,499',
    bladderPrep: 'No strict fasting (8–10h if Lipids/Iron added)',
    parametersEvaluated: [
      'Gynecology / Pelvic Ultrasound (Uterus, Ovaries & Cysts)',
      'Thyroid Profile (TSH, T3, T4) & Serum Prolactin',
      'CBC, Blood Group/Rh & Rubella IgG Immunity',
      'HbA1c, Vitamin D, Vitamin B12 & Iron Profile',
      'Optional: AMH Ovarian Reserve & Breast Sonomammography',
    ],
    whoShouldChoose: [
      'Pre-marital or preconception women preparing calmly for a healthy pregnancy',
      'Women managing PCOS, acne, erratic periods, or unexplained weight gain',
      'Preventive annual wellness combining pelvic imaging + key endocrine labs',
      'Post-pregnancy recovery checkups restoring iron, thyroid & vitamin balance',
    ],
    prepSteps: [
      'Pause high-dose biotin gummies 48 hrs before hormone/thyroid blood draws.',
      'Share if planning pregnancy within the next 6 months so Rubella/folate notes align.',
      'Wear a comfortable two-piece outfit for smooth private scanning.',
    ],
    ivfRelayHighlights: [
      'Combines automated ISO 15189-aligned pathology and MD pelvic ultrasound in one docket.',
      "Optional preconception breast Sonomammography available inside our adjacent women's wing.",
      'Itemized GST receipt included for corporate/80D preventive reimbursements.',
    ],
    image: FERTILITY_IMAGES.wellnessLounge,
    imageAlt: "Peaceful botanical women's health reception sanctuary",
    serviceFaqs: [
      {
        q: 'Should women check Rubella immunity and Thyroid BEFORE trying to conceive?',
        a: 'Yes — checking TSH, Rubella IgG, Hemoglobin, and Vitamin D before pregnancy lets your doctor optimize levels or vaccinate safely well ahead of conception.',
      },
      {
        q: 'Can I add a Breast Sonomammography to my Reproductive Health Screening?',
        a: "Yes — both radiation-free women's imaging suites sit side-by-side inside our Kharghar sanctuary for a seamless single-morning wellness check.",
      },
    ],
  },
  {
    id: 'fer-10',
    slug: 'hsg-test',
    code: 'FER-10',
    name: 'HSG Test',
    href: `${BASE}/hsg-test`,
    pillarSlug: 'hsg-test',
    canonicalUrl: `${FERTILITY_LIVE_SITE_ORIGIN}${BASE}/hsg-test`,
    pillarId: 'tubal-reproductive',
    scanMethod: 'hsg-xray',
    tagline: 'Low-dose Digital Hysterosalpingography for fallopian tube patency',
    shortDesc:
      'Gold-standard digital fluoroscopy X-ray test mapping exact uterine cavity contour and bilateral fallopian tube openness (spill) on Days 7–10 in a gentle female-led suite.',
    clinicalOverview:
      'Blocked fallopian tubes account for nearly 25–30% of female fertility challenges — yet cause zero daily symptoms. Our Digital HSG Test uses ultra-low-dose fluoroscopy and warm sterile water-soluble contrast to capture crisp permanent X-ray frames of your uterine cavity and free bilateral peritoneal spill, performed with gentle pacing, warm explanation, and optional mild pre-procedure pain relief advised by your doctor.',
    cycleWindow: 'STRICTLY Cycle Days 7–10 (after period ends, before ovulation)',
    radiationFree: false,
    examDuration: '15–20 Minutes (Procedure: ~5 mins)',
    reportTurnaround: '30–60 Minutes (+ Print Film Pack)',
    priceHint: '₹2,800 – ₹4,200',
    bladderPrep: 'Empty bladder • Light meal OK • Abstain Day 1 till scan',
    parametersEvaluated: [
      'Bilateral Fallopian Tube Patency & Free Spill',
      'Proximal vs Distal Tubal Blockage / Hydrosalpinx',
      'Uterine Cavity Shape (Septum, Unicornuate, Bicornuate)',
      'Filling Defects (Polyps, Submucous Fibroids, Synechiae)',
      'Permanent High-Resolution Digital Fluoroscopy Films',
    ],
    whoShouldChoose: [
      'Women advised by a gynecologist/IVF specialist to confirm open fallopian tubes',
      'Couples trying to conceive for 12+ months (or 6+ months if age 35+)',
      'History of pelvic infection (PID), endometriosis, ectopic pregnancy, or pelvic surgery',
      'Evaluating uterine cavity shape prior to recurrent-loss treatment',
    ],
    prepSteps: [
      'Book strictly between Days 7–10 after period start (once bleeding completely stops).',
      'Avoid unprotected intercourse from Day 1 of period until your HSG is done (safety rule).',
      'Ask your doctor if a mild pain reliever 30–60 mins prior is right for you.',
      'Inform us of any iodine/contrast dye allergy, fever, or active pelvic infection.',
    ],
    ivfRelayHighlights: [
      'High-contrast digital films clearly appreciated by fertility surgeons & IVF centers worldwide.',
      "Often brings a bonus 'tubal flushing' gentle clearance of tiny mucus plugs.",
      "Rest quietly for 15–20 mins in our private women's lounge afterwards before heading home.",
    ],
    image: FERTILITY_IMAGES.hsgSsgSuite,
    imageAlt: 'Spotless modern low-dose digital fluoroscopy suite for gentle HSG testing',
    serviceFaqs: [
      {
        q: 'Why must an HSG Test be scheduled only between Cycle Days 7 and 10?',
        a: 'During Days 7–10, period bleeding has stopped and ovulation has NOT yet occurred — ensuring zero risk of disturbing an early pregnancy and giving the cleanest cavity view.',
      },
      {
        q: 'How painful is an HSG Test and how long does it last?',
        a: 'The dye-imaging step takes only 3–5 minutes and feels similar to brief period cramps for most women. Our gentle pacing, warm contrast, and female staff keep discomfort minimal — and a gentle pain reliever beforehand (if advised by your doctor) helps even more.',
      },
    ],
  },
  {
    id: 'fer-11',
    slug: 'ssg-test',
    code: 'FER-11',
    name: 'SSG Test',
    href: `${BASE}/ssg-test`,
    pillarSlug: 'ssg-test',
    canonicalUrl: `${FERTILITY_LIVE_SITE_ORIGIN}${BASE}/ssg-test`,
    pillarId: 'tubal-reproductive',
    scanMethod: 'ssg-saline',
    tagline: '100% radiation-free Saline Sonosalpingography (gentler HSG alternative)',
    shortDesc:
      'Gentle ultrasound-guided tubal patency test using warm sterile saline — zero X-ray radiation, zero iodine contrast dye, and superior uterine polyp/fibroid detection.',
    clinicalOverview:
      'Sonosalpingography (SSG / Saline Infusion Sonography) checks both your uterine cavity AND fallopian tube openness in real time under high-frequency ultrasound — with ZERO X-ray radiation and ZERO iodinated contrast dye. Because warm sterile saline is used, SSG is completely safe for women with dye allergies, significantly gentler with lower cramping, and excels at highlighting soft-tissue polyps and submucous fibroids.',
    cycleWindow: 'STRICTLY Cycle Days 7–10 (post-period, pre-ovulation)',
    radiationFree: true,
    examDuration: '15–25 Minutes',
    reportTurnaround: '20–40 Minutes (Same Visit)',
    priceHint: '₹2,500 – ₹3,800',
    bladderPrep: 'Empty bladder • Light meal OK • Abstain Day 1 till scan',
    parametersEvaluated: [
      'Real-Time Bilateral Tubal Patency & Free Saline Spill',
      'Crystal-Clear Uterine Cavity (Polyps, Adhesions, Septum)',
      'Submucous Fibroid Indentation Measurement',
      'Simultaneous Ovarian & Endometrial Evaluation',
      'Color Doppler Flow Tracking Inside Tubes',
    ],
    whoShouldChoose: [
      'Women wanting a 100% radiation-free, gentler alternative to HSG X-ray',
      'Patients with iodine or contrast-dye allergies',
      'Suspected endometrial polyps, Asherman adhesions, or uterine septum',
      'Early fertility evaluation pairing tubal patency + ovarian review in one test',
    ],
    prepSteps: [
      'Schedule strictly between Cycle Days 7–10 once bleeding stops completely.',
      'Abstain from unprotected intercourse from Day 1 of period until after your SSG.',
      "Carry your gynecologist's referral; ask if a mild anti-spasmodic/pain tablet beforehand suits you.",
      'You may walk home normally right after a brief 10–15 minute rest — bring a pantyliner for light saline leakage.',
    ],
    ivfRelayHighlights: [
      'Real-time ultrasound video/stills reviewed calmly with you right in our female-led suite.',
      'Zero radiation burden means trying to conceive the very next window is completely safe.',
      'Structured report immediately sent to your gynecologist or IVF clinic via WhatsApp.',
    ],
    image: FERTILITY_IMAGES.hsgSsgSuite,
    imageAlt: 'Modern serene suite prepared for radiation-free SSG saline tubal patency test',
    serviceFaqs: [
      {
        q: 'Is an SSG Test less painful than an HSG Test?',
        a: 'Yes — most women report noticeably gentler, shorter cramping during SSG because warm sterile saline replaces thick iodine X-ray dye and avoids X-ray gantry positioning.',
      },
      {
        q: 'Can we try to conceive in the exact same cycle after an SSG Test?',
        a: 'Yes — because SSG uses zero radiation and sterile saline only, many doctors encourage resuming natural trying right after ovulation that same cycle (confirming with your physician).',
      },
    ],
  },
];

// ── HERO INTERACTIVE CYCLE-TIMING PLANNER (4) ────────────────────────────────
export const CYCLE_TIMING_PLANNER: FertilityCyclePhase[] = [
  {
    id: 'day-2-5',
    window: 'Day 2–5',
    label: 'Period Baseline',
    title: 'Baseline AFC & Reproductive Hormones',
    summary:
      'Measure resting Antral Follicle Count (AFC) plus synchronized LH, FSH, Estradiol & AMH right at the start of your cycle.',
    recommendedSlugs: ['fertility-assessment', 'fertility-scan', 'reproductive-health-screening'],
    badge: 'Ovarian Reserve',
  },
  {
    id: 'day-7-10',
    window: 'Day 7–10',
    label: 'Post-Period',
    title: 'Tubal Patency (HSG / SSG) & Polyp Window',
    summary:
      'Thin lining & zero pregnancy risk — the ONLY medically approved window to check open fallopian tubes and cavity polyps.',
    recommendedSlugs: ['ssg-test', 'hsg-test', 'pelvic-scan-for-fertility'],
    badge: 'Strict Window',
  },
  {
    id: 'day-9-14',
    window: 'Day 9–14',
    label: 'Fertile Rise',
    title: 'Serial Follicular Growth & Lining Check',
    summary:
      'Track dominant follicle climbing toward 18–22 mm alongside Grade-A trilaminar endometrium for natural timing or IUI trigger.',
    recommendedSlugs: ['follicular-study', 'ovulation-monitoring', 'fertility-monitoring'],
    badge: 'Peak Window',
  },
  {
    id: 'day-15-21',
    window: 'Day 15–21',
    label: 'Post-Ovulation',
    title: 'Ovulation Release & Luteal Confirmation',
    summary:
      'Verify follicle rupture, corpus luteum Doppler flow, and optional Day-21 Serum Progesterone confirming healthy egg release.',
    recommendedSlugs: ['ovulation-study', 'gynecology-ultrasound', 'fertility-monitoring'],
    badge: 'Confirmation',
  },
];

// ── SERIAL FOLLICULAR MILESTONE TRACKER (4 VISITS) ───────────────────────────
export const FOLLICLE_MILESTONE_VISITS: FollicleMilestoneVisit[] = [
  {
    visit: 'VISIT 01',
    day: 'Day 2–3 / Day 8',
    phase: 'Baseline & Recruitment',
    size: '< 10–12 mm',
    lining: '3–5 mm (Thin)',
    note: 'Confirms zero leftover cysts, measures resting AFC, and tracks early dominant follicle selection.',
    progressPct: 28,
  },
  {
    visit: 'VISIT 02',
    day: 'Day 10–11',
    phase: 'Active Growth',
    size: '13–15 mm',
    lining: '6–7 mm (Developing)',
    note: 'Dominant follicle grows ~1.5–2 mm/day while uterine lining begins forming three crisp layers.',
    progressPct: 58,
  },
  {
    visit: 'VISIT 03',
    day: 'Day 12–14',
    phase: 'Pre-Ovulatory Peak',
    size: '18–22 mm ★',
    lining: '8–11 mm (Grade A)',
    note: 'Optimal mature egg size & triple-line receptivity — prime timing for natural conception or hCG trigger / IUI.',
    progressPct: 88,
  },
  {
    visit: 'VISIT 04',
    day: 'Day 14–16',
    phase: 'Rupture Confirmed',
    size: 'Collapsed / CL',
    lining: 'Secretory Shift',
    note: 'Visual confirmation of released egg, healthy corpus luteum Doppler flow, and minimal free pelvic fluid.',
    progressPct: 100,
  },
];

// ── HSG VS SSG COMPARISON TABLE (7 ROWS) ─────────────────────────────────────
export const HSG_VS_SSG_ROWS: HsgVsSsgRow[] = [
  {
    factor: 'Radiation Exposure',
    hsg: 'Ultra-low digital X-ray fluoroscopy',
    ssg: '100% Radiation-Free (Ultrasound)',
  },
  {
    factor: 'Contrast Medium Used',
    hsg: 'Sterile water-soluble iodine dye',
    ssg: 'Warm sterile saline (zero dye)',
  },
  {
    factor: 'Iodine Allergy Safety',
    hsg: 'Requires pre-screening / caution',
    ssg: '100% Safe for dye-allergic patients',
  },
  {
    factor: 'Tubal Openness Accuracy',
    hsg: 'Gold Standard (permanent X-ray films)',
    ssg: 'High real-time Doppler accuracy',
  },
  {
    factor: 'Polyps / Fibroids / Ovaries',
    hsg: 'Shows cavity outline only',
    ssg: 'Superior — sees soft tissue + ovaries',
  },
  {
    factor: 'Comfort & Cramping',
    hsg: 'Brief mild–moderate period-like cramp',
    ssg: 'Noticeably gentler & shorter cramp',
  },
  {
    factor: 'Required Cycle Window',
    hsg: 'Strictly Days 7–10 post-period',
    ssg: 'Strictly Days 7–10 post-period',
  },
];

// ── 4 CURATED WOMEN'S & FERTILITY PACKAGES ───────────────────────────────────
export const FERTILITY_CARE_PACKAGES: FertilityCarePackage[] = [
  {
    id: 'cycle-pack',
    code: 'FER-PKG-01',
    badge: 'Most Booked',
    title: 'Complete Cycle Follicular Monitoring Pack',
    method: '3–4 Serial TVS Scans + Doppler',
    window: 'Day 8–16',
    price: '₹2,499',
    offerPrice: 2499,
    mrp: '₹3,800',
    mrpPrice: 3800,
    savings: 'Save ₹1,301',
    savingsPercent: 34,
    discountBadge: '34% OFF',
    idealFor: 'Natural conception timing, Letrozole/Clomid cycles & IUI preparation',
    includes: [
      '3 to 4 Serial Follicular Growth Visits',
      'Endometrial Thickness & Grade-A Pattern',
      'Perifollicular Color Doppler Check',
      'Rupture & Corpus Luteum Confirmation',
      'Instant WhatsApp Relay to Gynecologist',
    ],
    imageUrl: FERTILITY_IMAGES.heroTvsSuite,
    imageAlt: 'Private calm fertility ultrasound suite for serial follicular study',
    bookingName: 'Complete Cycle Follicular Monitoring Pack (3–4 Scans)',
    mode: 'cycle',
  },
  {
    id: 'fertility-assess-all',
    code: 'FER-PKG-02',
    badge: '360° Baseline',
    title: 'Female Fertility Assessment (Scan + Hormones)',
    method: 'AFC Ultrasound + CLIA Blood Panel',
    window: 'Day 2–5 Ideal',
    price: '₹3,999',
    offerPrice: 3999,
    mrp: '₹6,200',
    mrpPrice: 6200,
    savings: 'Save ₹2,201',
    savingsPercent: 36,
    discountBadge: '36% OFF',
    idealFor: 'Couples starting out, age 30+ reserve clarity & PCOS evaluation',
    includes: [
      'Baseline Pelvic & 3D AFC Ultrasound',
      'Serum AMH (Ovarian Reserve)',
      'Day 2–5 FSH, LH & Estradiol (E2)',
      'Ultra-Sensitive TSH & Prolactin',
      'Unified Scan + Lab PDF Dossier',
    ],
    imageUrl: FERTILITY_IMAGES.pelvicRadiologist,
    imageAlt: 'Senior female radiologist reviewing baseline fertility assessment ultrasound',
    bookingName: 'Female Fertility Assessment (Scan + Hormones)',
    mode: 'single',
  },
  {
    id: 'ssg-patency-pack',
    code: 'FER-PKG-03',
    badge: 'Zero Radiation',
    title: 'Gentle SSG Tubal Patency & Cavity Mapping',
    method: 'Saline Sonosalpingography + Doppler',
    window: 'Day 7–10 Strict',
    price: '₹3,199',
    offerPrice: 3199,
    mrp: '₹4,800',
    mrpPrice: 4800,
    savings: 'Save ₹1,601',
    savingsPercent: 33,
    discountBadge: '33% OFF',
    idealFor: 'Radiation-free gentle alternative to HSG checking open tubes & polyps',
    includes: [
      'Pre-Procedure Pelvic & Ovarian Check',
      'Sterile Warm-Saline Tubal Patency (SSG)',
      'Uterine Cavity Polyp / Septum Screen',
      'Female MD Radiologist Real-Time Review',
      'Private Rest Lounge + Instant PDF',
    ],
    imageUrl: FERTILITY_IMAGES.hsgSsgSuite,
    imageAlt: 'Modern serene suite prepared for radiation-free SSG tubal patency test',
    bookingName: 'Gentle SSG Tubal Patency & Cavity Mapping',
    mode: 'single',
  },
  {
    id: 'pcos-wellness',
    code: 'FER-PKG-04',
    badge: 'Preventive Care',
    title: 'PCOS & Reproductive Health Screening',
    method: 'Gynec Scan + Metabolic Hormone Lab',
    window: 'Any Cycle Day',
    price: '₹3,499',
    offerPrice: 3499,
    mrp: '₹5,400',
    mrpPrice: 5400,
    savings: 'Save ₹1,901',
    savingsPercent: 35,
    discountBadge: '35% OFF',
    idealFor: 'Irregular periods, acne, weight shifts, preconception & annual wellness',
    includes: [
      'High-Res Gynecology Pelvic Ultrasound',
      'Thyroid Profile (T3, T4, TSH) & Prolactin',
      'HbA1c, Fasting Insulin & Vitamin D',
      'CBC, Blood Group/Rh & Rubella IgG',
      'Same-Day MD Verified Reports',
    ],
    imageUrl: FERTILITY_IMAGES.hormoneLab,
    imageAlt: 'Automated fertility hormone laboratory testing PCOS and reproductive markers',
    bookingName: 'PCOS & Reproductive Health Screening',
    mode: 'single',
  },
];

// ── 6 COMFORT & CYCLE-PREP GUIDES ────────────────────────────────────────────
export const FERTILITY_PREP_CARDS: FertilityPrepCard[] = [
  {
    code: 'GUIDE 01',
    title: 'Simple Bladder Prep Rule',
    desc: 'Empty your bladder right before transvaginal (TVS) fertility scans for crisp comfort. Drink 3–4 glasses of water ONLY for abdominal (TAS) scans.',
  },
  {
    code: 'GUIDE 02',
    title: 'Day 7–10 HSG / SSG Safety',
    desc: 'Tubal patency tests are scheduled strictly after period ends and before ovulation, with abstinence from Day 1 until scan completion.',
  },
  {
    code: 'GUIDE 03',
    title: 'Gentle Pain-Minimized Protocol',
    desc: 'Warmed sterile saline/contrast, unhurried pacing, soft positioning, and optional pre-procedure pain relief advised by your physician.',
  },
  {
    code: 'GUIDE 04',
    title: '100% Female MD Sanctuary',
    desc: 'Every pelvic scan, follicular tracking visit, and HSG/SSG procedure is led gently by female specialists headed by Dr. Prathibha Patil (MD, DNB).',
  },
  {
    code: 'GUIDE 05',
    title: 'Instant IVF / Gynec Relay',
    desc: 'Structured cumulative tables and labeled scans reach you and your fertility specialist via WhatsApp within 15–30 minutes.',
  },
  {
    code: 'GUIDE 06',
    title: 'Ethical Statutory Compliance',
    desc: 'Strict PCPNDT & AERB compliance across all reproductive and early-pregnancy services — compassionate care without judgment.',
  },
];

// ── 6-STAGE FERTILITY SANCTUARY TOUR ─────────────────────────────────────────
export const FERTILITY_SANCTUARY_STAGES: FertilitySanctuaryStage[] = [
  {
    step: '01',
    tag: 'TVS Suite',
    title: 'Sunlit Private Fertility & Follicular Ultrasound Suite',
    subtitle:
      'Calm oat-linen interiors designed for unhurried, respectful follicular tracking and gynecology imaging.',
    image: FERTILITY_IMAGES.heroTvsSuite,
  },
  {
    step: '02',
    tag: 'Couple Consult',
    title: 'Warm Private Fertility Review & Counseling Room',
    subtitle:
      'Unhurried plain-language explanation of follicle growth, lining grades, AFC reserve, and next steps.',
    image: FERTILITY_IMAGES.cycleConsult,
  },
  {
    step: '03',
    tag: 'HSG / SSG Suite',
    title: 'Low-Dose Digital Fluoroscopy & Gentle SSG Room',
    subtitle:
      'Spotless, comfort-focused tubal patency bay equipped for both radiation-free SSG and digital HSG.',
    image: FERTILITY_IMAGES.hsgSsgSuite,
  },
  {
    step: '04',
    tag: 'Hormone Lab',
    title: 'Integrated CLIA Endocrinology & AMH Blood Lab',
    subtitle:
      'AMH, LH, FSH, Estradiol, Progesterone, Prolactin & Thyroid assays analyzed under one roof same day.',
    image: FERTILITY_IMAGES.hormoneLab,
  },
  {
    step: '05',
    tag: 'MD Review',
    title: 'Dedicated Pelvic & 3D Fertility Reporting Workstation',
    subtitle:
      'Cumulative multi-visit follicle charts and uterine Doppler flow measured consistently by senior female MDs.',
    image: FERTILITY_IMAGES.pelvicRadiologist,
  },
  {
    step: '06',
    tag: 'Sanctuary Lounge',
    title: "Tranquil Botanical Women's Waiting Lounge",
    subtitle:
      'Peaceful private recovery and waiting area insulated from general hospital rush — rest comfortably post-HSG/SSG.',
    image: FERTILITY_IMAGES.wellnessLounge,
  },
];

// ── SENIOR FEMALE MEDICAL LEADERSHIP (2) ─────────────────────────────────────
export const FERTILITY_DOCTORS: FertilityDoctor[] = [
  {
    id: 'dr-prathibha-patil',
    name: 'Dr. Prathibha Patil',
    role: "Senior Consulting Radiologist & Women's Fertility Imaging Lead",
    degrees: 'MBBS, MD, DNB – Radiodiagnosis & Clinical Governance',
    registration: '61719 Maharashtra Medical Council, 1989',
    experience: '30+ Years Clinical Experience',
    locationBadge: 'Female Lead • Kharghar',
    quote:
      'The fertility journey asks for patience, sensitivity, and exact millimeter accuracy. Our private sanctuary treats every cycle visit with warmth, privacy, and unhurried clarity.',
    bio: 'With 30+ years spanning MGM Hospitals, Apollo, and Medicover, Dr. Prathibha Patil oversees follicular tracking, baseline AFC evaluations, 3D gynecological ultrasound, radiation-free SSG, and low-dose digital HSG reporting across Henotic Diagnostics.',
    image: 'https://cdn.henoticdiagnostics.com/Leadership/dr-pratibha-patil-radiologist.webp',
    focus: [
      'Follicular & Ovulation Studies',
      'Gynecology & 3D Pelvic Scans',
      'Gentle HSG & SSG Patency',
      'IVF Baseline Coordination',
    ],
  },
  {
    id: 'dr-amulya-patil',
    name: 'Dr. Amulya Patil',
    role: 'Consultant Pathologist & Reproductive Endocrinology Lab Lead',
    degrees: 'MBBS, MD, DNB – Pathology',
    registration: '2010/01/0129 Maharashtra Medical Council, 2010',
    experience: '15+ Years Clinical Experience',
    locationBadge: 'Female Lead • Kharghar',
    quote:
      'Synchronizing precise CLIA hormone testing — AMH, LH, Estradiol, TSH, Prolactin — with same-day pelvic imaging gives couples faster, clearer decisions every cycle.',
    bio: 'With academic associations at MGM and Dr. D. Y. Patil institutions, Dr. Amulya Patil directs automated reproductive hormone immunoassays, preconception wellness blood panels, and ISO 15189/EQAS laboratory quality control.',
    image: 'https://cdn.henoticdiagnostics.com/Leadership/dr.amulya-patil.webp',
    focus: [
      'AMH, LH, FSH & Estradiol Labs',
      'Thyroid & Prolactin Precision',
      'PCOS Metabolic Profiling',
      'Preconception Screening QA',
    ],
  },
];

// ── VERIFIED PATIENT TESTIMONIALS (6) ────────────────────────────────────────
export const FERTILITY_TESTIMONIALS: FertilityTestimonial[] = [
  {
    id: 1,
    name: 'Priya Sharma',
    service: 'Complete Cycle Follicular Study (4 Visits)',
    quote:
      'Every morning visit took barely 15 minutes with zero crowd. Dr. Prathibha Patil sent clean cumulative follicle charts straight to my gynecologist within 20 minutes — made our IUI cycle stress-free!',
    image:
      'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-full-body-checkup-testimonial-priya-sharma.webp',
    rating: 5,
  },
  {
    id: 2,
    name: 'Sneha Patil',
    service: 'Radiation-Free SSG Tubal Patency Test',
    quote:
      'I was terrified of doing an HSG X-ray until my doctor suggested SSG here. The female team was wonderfully gentle, zero radiation, barely mild cramping, and instant good news that both tubes were open.',
    image:
      'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-full-body-health-checkup-testimonial-sneha-patil.webp',
    rating: 5,
  },
  {
    id: 3,
    name: 'Neha Kulkarni',
    service: 'Female Fertility Assessment (Scan + AMH)',
    quote:
      'Getting my Day-3 AFC ultrasound and AMH, FSH, LH, TSH blood tests done together in one serene Kharghar morning saved us weeks. Transparent pricing and genuinely empathetic care.',
    image:
      'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-complete-body-checkup-testimonial-neha-kulkarni.webp',
    rating: 5,
  },
  {
    id: 4,
    name: 'Amit Deshmukh',
    service: "Wife's HSG Test (Digital Fluoroscopy)",
    quote:
      'Everything ran with remarkable warmth and dignity — quiet waiting lounge, clear explanation beforehand, crisp films for our specialist in Vashi, and a calm recovery room afterward.',
    image:
      'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-preventive-health-checkup-testimonial-amit-deshmukh.webp',
    rating: 5,
  },
  {
    id: 5,
    name: 'Rahul Mehta',
    service: 'Local IVF Cycle Monitoring',
    quote:
      'Traveling to South Mumbai for every follicle scan was exhausting. Doing our baseline AFC, lining checks, and Estradiol labs locally here kept our IVF doctor completely synced every single afternoon.',
    image:
      'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-comprehensive-health-checkup-testimonial-rahul-mehta.webp',
    rating: 5,
  },
  {
    id: 6,
    name: 'Suresh Iyer',
    service: 'PCOS & Reproductive Health Screening',
    quote:
      "Spotless women's wing, polite staff, zero rushed answers. My daughter's abdominal pelvic ultrasound and hormone panel gave us clarity and a calm path forward.",
    image:
      'https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-annual-health-checkup-testimonial-suresh-iyer.webp',
    rating: 5,
  },
];

// ── 12 COMPREHENSIVE FERTILITY FAQS ──────────────────────────────────────────
export const FERTILITY_FAQS: Array<{ q: string; a: string }> = [
  {
    q: 'How many visits does a Follicular Study cycle take?',
    a: 'Usually 3 to 4 quick scans per cycle — starting around Day 8–9 (or Day 2–3 in medicated/IVF cycles), repeated every 2–3 days until the dominant follicle hits 18–22 mm and egg rupture is confirmed.',
  },
  {
    q: 'Should I choose an HSG Test or an SSG Test to check fallopian tubes?',
    a: 'Both evaluate whether tubes are open on Cycle Days 7–10. HSG uses ultra-low-dose X-ray fluoroscopy and iodine dye (providing permanent film maps), while SSG uses warm sterile saline and ultrasound — 100% radiation-free, dye-allergy safe, gentler, and better for spotting uterine polyps.',
  },
  {
    q: 'Why must HSG and SSG Tests be done strictly on Days 7–10 of my cycle?',
    a: 'After period bleeding stops and BEFORE ovulation occurs, the uterine lining is thin for maximum clarity and there is zero risk of accidentally exposing an early unconfirmed pregnancy.',
  },
  {
    q: 'Is a transvaginal (TVS) fertility scan painful?',
    a: 'No — most women find it very comfortable and quick (~5–8 minutes), with zero full-bladder discomfort. A female attendant is always present and our female MD Radiologist uses a slender warmed probe with sterile disposable covers.',
  },
  {
    q: 'Do I need a full bladder or an empty bladder for fertility scans?',
    a: 'Empty your bladder immediately before any transvaginal (TVS) follicular, baseline fertility, HSG, or SSG scan. A full bladder (3–4 glasses of water) is required ONLY for external transabdominal (TAS) scans — commonly used for teens or unmarried patients.',
  },
  {
    q: 'What is the ideal follicle size and endometrial lining for conception?',
    a: 'In most natural cycles, a mature pre-ovulatory follicle reaches 18–22 mm diameter, paired ideally with a 7–11 mm Grade-A trilaminar (triple-line) endometrium showing healthy Color Doppler blood flow.',
  },
  {
    q: 'Can I get both AMH blood tests and baseline AFC ultrasound on the same day?',
    a: 'Yes — our Kharghar hub houses both the private fertility ultrasound suite and automated CLIA hormone lab, letting you finish AFC ultrasound plus AMH, LH, FSH, TSH, and Prolactin in one single morning visit.',
  },
  {
    q: 'Is a female radiologist guaranteed for all fertility & pelvic scans?',
    a: "Yes — 100% of our women's fertility wing is female-staffed and led by senior MD Radiologist Dr. Prathibha Patil (30+ yrs experience) for complete comfort, privacy, and dignity.",
  },
  {
    q: 'Can you share my Follicular Study reports directly with my IVF clinic?',
    a: 'Yes — cumulative multi-visit PDF charts and labeled scan images are sent via WhatsApp and email within 15–30 minutes so your out-of-station gynecologist or IVF doctor can adjust dosing promptly.',
  },
  {
    q: 'What is the difference between a home ovulation strip and an Ovulation Study?',
    a: 'Urine LH strips only predict a hormone surge — they cannot measure uterine lining thickness or confirm whether the egg actually released. Ultrasound Ovulation Study confirms both visually.',
  },
  {
    q: 'How does a Fertility Scan evaluate PCOS/PCOD?',
    a: 'Using updated Rotterdam ultrasound criteria, we carefully evaluate bilateral ovarian volume (>10 cc) and peripheral antral follicle counts — pairing results cleanly with LH/FSH, TSH, Prolactin, and HbA1c labs.',
  },
  {
    q: 'Can we try to conceive in the same month after an SSG or HSG Test?',
    a: 'SSG uses zero radiation and sterile saline only, so doctors often approve trying right after ovulation the same cycle. For HSG, confirm with your gynecologist — many encourage trying once light spotting settles because gentle flushing can even aid patency.',
  },
];

// ── CROSS-ECOSYSTEM HUB LINKS (CANONICAL 4-LEVEL SILO URLS) ──────────────────
export const CROSS_ECOSYSTEM_HUBS: FertilityCrossEcosystemHub[] = [
  {
    label: 'Pregnancy & Fetal Medicine (30)',
    href: '/services/pregnancy-fetal-medicine',
    desc: 'Early viability, NT scan, Anomaly Level 2, Fetal Echo & Growth',
  },
  {
    label: 'Breast Imaging & 3D DBT (10)',
    href: '/services/breast-imaging',
    desc: 'Female-led Digital/3D Mammography & radiation-free Sonomammography',
  },
  {
    label: 'Pathology & Lab Tests (24)',
    href: '/services/pathology-lab-tests',
    desc: 'AMH, Thyroid, Hormones, CBC, HbA1c & 24/7 home collection',
  },
  {
    label: 'Ultrasound & Sonography (34)',
    href: '/services/ultrasound-sonography',
    desc: 'Abdomen, KUB, Thyroid, Small Parts & Guided Procedures',
  },
  {
    label: 'Color Doppler & Vascular (21)',
    href: '/services/doppler-studies',
    desc: 'Uterine Artery, Obstetric, Carotid, Renal & Limb Doppler',
  },
];

// ── CLINICAL REFERENCE STANDARDS (4) ─────────────────────────────────────────
export const FERTILITY_CLINICAL_REFERENCES: FertilityClinicalReference[] = [
  {
    org: 'ASRM / ESHRE Consensus',
    title: 'Evidence-Based Infertility Imaging & Tubal Patency Guidelines',
    note: 'Defines Day 2–5 AFC reserve testing, Day 7–10 HSG/SSG timing & ovulation confirmation standards.',
  },
  {
    org: 'ISUOG Gynecology Guidance',
    title: '3D Pelvic Ultrasound & Endometrial Receptivity Standards',
    note: 'Structured evaluation of uterine cavity anomalies, fibroids, polyps, and ovarian morphology.',
  },
  {
    org: 'Rotterdam PCOS Criteria',
    title: 'Standardized Ovarian Volume & Follicle Distribution Assessment',
    note: 'Unified imaging + clinical endocrine framework for accurate PCOS diagnosis without over-calling.',
  },
  {
    org: 'AERB Low-Dose Governance',
    title: 'Digital Fluoroscopy Safety for Hysterosalpingography (HSG)',
    note: 'ALARA pulsed low-dose imaging protocols protecting reproductive organs during Day 7–10 checks.',
  },
];
